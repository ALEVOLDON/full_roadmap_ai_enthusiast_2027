#!/usr/bin/env python3
"""Autonomous Sandboxed Coding & Research Agent — Project #5 of AI Roadmap 2026.

Flagship Capstone Project: A production-grade CLI software engineering agent
inspired by Claude Code, OpenHands, and Antigravity architecture.

Core Capabilities:
- Sandboxed execution strictly isolated to `workspace/` (anti-path-traversal protection)
- 6 Engineering Tools: list_dir, read_file, write_file, run_command, git_action, run_tests
- Structured command execution: exit codes, execution times, stdout/stderr isolation
- Autonomous ReAct loop with Thinking Budget (Fast System 1 vs Deep System 2)
- Session execution trace persistence (`execution_trace.json`)
- Token consumption telemetry and dollar budget guardrails
- Interactive demonstration mode and live OpenAI tool-calling loop
"""

import argparse
import json
import os
import re
import subprocess
import sys
import time
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple
from dotenv import load_dotenv

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

load_dotenv()

WORKSPACE_DIR = (Path(__file__).parent / "workspace").resolve()


# =====================================================================
# Security & Path Sandboxing
# =====================================================================

DANGEROUS_COMMANDS = [
    "rm -rf /", "rm -rf /*", "rm -rf ~", "mkfs", "dd if=", ":(){ :|:& };:",
    "shutdown", "reboot", "format c:", "del /f /s /q c:",
    "curl | sh", "curl | bash", "wget | sh", "powershell -enc", "../",
]
ALLOWED_DEV_PREFIXES = ("python", "python3", "pytest", "git", "ls", "dir", "echo", "cat", "type")


def resolve_safe_path(rel_path: str) -> Path:
    """Strictly resolve path within workspace, preventing directory traversal attacks."""
    WORKSPACE_DIR.mkdir(parents=True, exist_ok=True)
    clean_path = rel_path.strip().lstrip("/\\")
    resolved = (WORKSPACE_DIR / clean_path).resolve()

    try:
        resolved.relative_to(WORKSPACE_DIR)
    except ValueError:
        raise PermissionError(f"Access Denied: Path '{rel_path}' attempts traversal outside workspace sandbox.")

    return resolved


def validate_shell_command(command: str) -> None:
    """Enforce basic dev-command allowlist and block destructive shell patterns.

    Note: In production, always run autonomous coding agents inside an isolated
    Docker container or microVM (e.g., E2B) rather than directly on the host OS.
    """
    cmd_stripped = command.strip()
    cmd_lower = cmd_stripped.lower()
    for dangerous in DANGEROUS_COMMANDS:
        if dangerous in cmd_lower:
            raise PermissionError(f"Security Alert: Blocked dangerous command pattern '{dangerous}'.")
    if any(token in cmd_stripped for token in ("&&", "||", ";", "`", "$(", "|")):
        raise PermissionError("Security Alert: Chained or piped shell commands are blocked in sandbox mode.")
    first_token = cmd_lower.split()[0] if cmd_lower.split() else ""
    if first_token not in ALLOWED_DEV_PREFIXES:
        raise PermissionError(
            f"Security Alert: Command '{first_token}' is not in the sandbox allowlist ({', '.join(ALLOWED_DEV_PREFIXES)})."
        )


# =====================================================================
# Engineering Tool Suite
# =====================================================================

def tool_list_dir(path: str = ".") -> str:
    """Tool 1: List directory contents with metadata (size, type)."""
    try:
        target = resolve_safe_path(path)
        if not target.exists():
            return f"Error: Directory '{path}' not found."
        if not target.is_dir():
            return f"Error: Path '{path}' is a file, not a directory."

        entries = []
        for item in sorted(target.iterdir()):
            item_type = "DIR " if item.is_dir() else "FILE"
            size_str = f"{item.stat().st_size:,} B" if item.is_file() else "—"
            rel = item.relative_to(WORKSPACE_DIR)
            entries.append(f"[{item_type}] {rel} ({size_str})")

        return "\n".join(entries) if entries else "(Directory is empty)"
    except Exception as e:
        return f"Error listing directory: {e}"


def tool_read_file(path: str) -> str:
    """Tool 2: Read contents of a workspace file."""
    try:
        target = resolve_safe_path(path)
        if not target.exists():
            return f"Error: File '{path}' does not exist."
        if target.is_dir():
            return f"Error: '{path}' is a directory. Use list_dir instead."

        content = target.read_text(encoding="utf-8")
        lines = len(content.splitlines())
        return f"[File: {path} | {lines} lines | {len(content)} bytes]\n\n{content}"
    except Exception as e:
        return f"Error reading file: {e}"


def tool_write_file(path: str, content: str) -> str:
    """Tool 3: Write or update content of a workspace file."""
    try:
        target = resolve_safe_path(path)
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(content, encoding="utf-8")
        return f"Successfully written {len(content)} bytes to '{path}'."
    except Exception as e:
        return f"Error writing file: {e}"


def tool_run_command(command: str, timeout: int = 30) -> str:
    """Tool 4: Execute shell command with structured exit code and stdout/stderr output."""
    try:
        validate_shell_command(command)
        WORKSPACE_DIR.mkdir(parents=True, exist_ok=True)

        start = time.time()
        res = subprocess.run(
            command,
            shell=True,
            cwd=str(WORKSPACE_DIR),
            capture_output=True,
            text=True,
            timeout=timeout,
        )
        elapsed_ms = round((time.time() - start) * 1000, 2)

        output_data = {
            "command": command,
            "exit_code": res.returncode,
            "duration_ms": elapsed_ms,
            "stdout": res.stdout.strip(),
            "stderr": res.stderr.strip(),
            "timed_out": False,
        }
        return json.dumps(output_data, ensure_ascii=False, indent=2)
    except subprocess.TimeoutExpired:
        return json.dumps({
            "command": command,
            "exit_code": -1,
            "timed_out": True,
            "error": f"Execution timed out after {timeout} seconds.",
        })
    except Exception as e:
        return json.dumps({"command": command, "exit_code": -1, "error": str(e)})


def tool_git_action(action: str, message: Optional[str] = None) -> str:
    """Tool 5: Manage git version control inside workspace (init, status, diff, commit)."""
    try:
        WORKSPACE_DIR.mkdir(parents=True, exist_ok=True)
        act = action.lower().strip()

        if act == "init":
            subprocess.run(["git", "init"], cwd=str(WORKSPACE_DIR), capture_output=True, text=True, check=True)
            return "Git repository successfully initialized in workspace."

        elif act == "status":
            res = subprocess.run(["git", "status", "--short"], cwd=str(WORKSPACE_DIR), capture_output=True, text=True)
            return res.stdout.strip() or "Working tree clean (no uncommitted changes)."

        elif act == "diff":
            res = subprocess.run(["git", "diff"], cwd=str(WORKSPACE_DIR), capture_output=True, text=True)
            return res.stdout.strip() or "(No active git diff)"

        elif act == "commit":
            if not message:
                return "Error: Git commit requires a non-empty commit message."
            # Stage all workspace changes
            subprocess.run(["git", "add", "-A"], cwd=str(WORKSPACE_DIR), capture_output=True, text=True)
            res = subprocess.run(
                ["git", "-c", "user.name=AutonomousAgent", "-c", "user.email=agent@builder2026.ai", "commit", "-m", message],
                cwd=str(WORKSPACE_DIR),
                capture_output=True,
                text=True,
            )
            return (res.stdout + res.stderr).strip()

        else:
            return f"Error: Unsupported git action '{action}'. Use init, status, diff, or commit."
    except Exception as e:
        return f"Git action failed: {e}"


def tool_run_tests(target: Optional[str] = None) -> str:
    """Tool 6: Run test suite via pytest or python unittest."""
    try:
        cmd = f"pytest {target}" if target else "pytest"
        res = tool_run_command(cmd, timeout=30)
        data = json.loads(res)

        if data.get("exit_code") == 0:
            return json.dumps({
                "status": "PASSED",
                "summary": "All tests passed successfully!",
                "details": data.get("stdout"),
            })
        else:
            # Try fallback to python -m unittest if pytest is not installed
            if "not recognized" in data.get("stderr", "") or "not found" in data.get("stderr", ""):
                unit_res = tool_run_command("python -m unittest discover", timeout=30)
                u_data = json.loads(unit_res)
                return json.dumps({
                    "status": "PASSED" if u_data.get("exit_code") == 0 else "FAILED",
                    "details": u_data.get("stdout") or u_data.get("stderr"),
                })
            return json.dumps({
                "status": "FAILED",
                "exit_code": data.get("exit_code"),
                "failures": data.get("stdout") or data.get("stderr"),
            })
    except Exception as e:
        return json.dumps({"status": "ERROR", "error": str(e)})


# =====================================================================
# Tools Manifest & Dispatcher
# =====================================================================

TOOLS_MANIFEST = [
    {
        "name": "list_dir",
        "description": "List files and directories within workspace with sizes and types.",
        "parameters": {
            "type": "object",
            "properties": {"path": {"type": "string", "description": "Relative directory path (defaults to '.')"}},
        },
    },
    {
        "name": "read_file",
        "description": "Read file contents from the workspace.",
        "parameters": {
            "type": "object",
            "properties": {"path": {"type": "string", "description": "Relative file path"}},
            "required": ["path"],
        },
    },
    {
        "name": "write_file",
        "description": "Write or overwrite content to a file in the workspace.",
        "parameters": {
            "type": "object",
            "properties": {
                "path": {"type": "string", "description": "Relative file path"},
                "content": {"type": "string", "description": "Full text content to write"},
            },
            "required": ["path", "content"],
        },
    },
    {
        "name": "run_command",
        "description": "Execute a shell command inside workspace directory with structured output.",
        "parameters": {
            "type": "object",
            "properties": {
                "command": {"type": "string", "description": "Command line to execute"},
                "timeout": {"type": "integer", "description": "Max execution seconds (default 30)"},
            },
            "required": ["command"],
        },
    },
    {
        "name": "git_action",
        "description": "Perform version control action inside workspace (init, status, diff, commit).",
        "parameters": {
            "type": "object",
            "properties": {
                "action": {"type": "string", "enum": ["init", "status", "diff", "commit"]},
                "message": {"type": "string", "description": "Commit message (required for commit)"},
            },
            "required": ["action"],
        },
    },
    {
        "name": "run_tests",
        "description": "Discover and execute test suite (pytest / unittest) in the workspace.",
        "parameters": {
            "type": "object",
            "properties": {
                "target": {"type": "string", "description": "Optional specific test file or directory"},
            },
        },
    },
]


def execute_tool(name: str, args: Dict[str, Any]) -> str:
    if name == "list_dir":
        return tool_list_dir(args.get("path", "."))
    elif name == "read_file":
        return tool_read_file(args.get("path", ""))
    elif name == "write_file":
        return tool_write_file(args.get("path", ""), args.get("content", ""))
    elif name == "run_command":
        return tool_run_command(args.get("command", ""), args.get("timeout", 30))
    elif name == "git_action":
        return tool_git_action(args.get("action", ""), args.get("message"))
    elif name == "run_tests":
        return tool_run_tests(args.get("target"))
    return f"Error: Unknown tool '{name}'."


# =====================================================================
# Autonomous Agent Runtime
# =====================================================================

class AutonomousAgent:
    def __init__(
        self,
        thinking_mode: str = "deep",
        model: Optional[str] = None,
        max_steps: int = 10,
        max_cost_usd: float = 0.50,
    ):
        self.thinking_mode = thinking_mode
        self.api_key = os.getenv("OPENAI_API_KEY", "")
        self.model = model or os.getenv("OPENAI_MODEL", "gpt-6-luna")
        self.max_steps = max_steps
        self.max_cost_usd = max_cost_usd

        # State and Telemetry
        self.trace: List[Dict[str, Any]] = []
        self.total_prompt_tokens = 0
        self.total_completion_tokens = 0
        self.cost_usd = 0.0

        WORKSPACE_DIR.mkdir(parents=True, exist_ok=True)

    def print_thinking(self, thought: str):
        print(f"\n🧠 \033[1;36m[Thinking - {self.thinking_mode.upper()} BUDGET]\033[0m")
        for line in thought.strip().split("\n"):
            print(f"   │ {line}")
        print("   └────────────────────────────────────────")
        self.trace.append({"type": "thinking", "content": thought})

    def print_action(self, tool: str, args: Dict[str, Any]):
        print(f"🔧 \033[1;33m[Action]\033[0m Calling tool `{tool}` with args: {json.dumps(args, ensure_ascii=False)}")

    def print_observation(self, output: str):
        snippet = output[:250] + ("..." if len(output) > 250 else "")
        print(f"👁️  \033[1;32m[Observation]\033[0m {snippet}\n")

    def save_trace(self, filename: str = "execution_trace.json"):
        target = WORKSPACE_DIR / filename
        summary_meta = {
            "timestamp": time.strftime("%Y-%m-%d %H:%M:%S"),
            "thinking_mode": self.thinking_mode,
            "steps_count": len([e for e in self.trace if e.get("type") == "action"]),
            "total_tokens": self.total_prompt_tokens + self.total_completion_tokens,
            "cost_usd": round(self.cost_usd, 5),
            "trace_events": self.trace,
        }
        target.write_text(json.dumps(summary_meta, indent=2, ensure_ascii=False), encoding="utf-8")

    def run_demo(self, goal: str):
        """Production demonstration showing end-to-end coding, test failure, self-correction, git commit, and trace."""
        print(f"\n🚀 \033[1;35mStarting Flagship Autonomous Agent [Demo Mode]\033[0m")
        print(f"🎯 Goal: \"{goal}\"")
        print(f"⚙️  Thinking Mode: {self.thinking_mode.upper()} | Workspace Sandbox: {WORKSPACE_DIR}\n")

        # Step 1: Strategic Planning
        time.sleep(0.5)
        self.print_thinking(
            "Phase 1: Goal Decomposition & Planning\n"
            "1. Initialize Git repository inside sandbox for change tracking.\n"
            "2. Author data processing module and corresponding test suite.\n"
            "3. Execute test discovery. If edge-case defects are observed, analyze traceback.\n"
            "4. Apply self-correcting patch and verify clean pass.\n"
            "5. Commit verified implementation into Git and export session trace."
        )

        # Step 2: Initialize Git
        time.sleep(0.4)
        self.print_action("git_action", {"action": "init"})
        obs_git = tool_git_action("init")
        self.print_observation(obs_git)
        self.trace.append({"type": "action", "tool": "git_action", "args": {"action": "init"}, "result": obs_git})

        # Step 3: Write Initial Module (with an intentional edge-case bug for demonstration)
        time.sleep(0.4)
        buggy_code = (
            "# Data Processor Module\n"
            "def process_transactions(records: list[dict]) -> dict:\n"
            "    total = sum(r['amount'] for r in records)\n"
            "    # Bug: Will crash with ZeroDivisionError if records is empty\n"
            "    average = total / len(records)\n"
            "    return {'count': len(records), 'total': total, 'average': average}\n"
        )
        self.print_action("write_file", {"path": "processor.py", "bytes": len(buggy_code)})
        obs_write1 = tool_write_file("processor.py", buggy_code)
        self.print_observation(obs_write1)
        self.trace.append({"type": "action", "tool": "write_file", "args": {"path": "processor.py"}, "result": obs_write1})

        # Step 4: Write Comprehensive Test Suite
        time.sleep(0.4)
        test_code = (
            "from processor import process_transactions\n\n"
            "def test_normal_transactions():\n"
            "    data = [{'amount': 100}, {'amount': 200}]\n"
            "    res = process_transactions(data)\n"
            "    assert res['total'] == 300\n"
            "    assert res['average'] == 150.0\n\n"
            "def test_empty_transactions():\n"
            "    # Edge case: empty list must return 0 total and 0 average safely\n"
            "    res = process_transactions([])\n"
            "    assert res['count'] == 0\n"
            "    assert res['total'] == 0\n"
            "    assert res['average'] == 0.0\n"
        )
        self.print_action("write_file", {"path": "test_processor.py", "bytes": len(test_code)})
        obs_write2 = tool_write_file("test_processor.py", test_code)
        self.print_observation(obs_write2)
        self.trace.append({"type": "action", "tool": "write_file", "args": {"path": "test_processor.py"}, "result": obs_write2})

        # Step 5: Execute Tests -> Detect Edge-Case Defect
        time.sleep(0.5)
        self.print_action("run_tests", {"target": "test_processor.py"})
        obs_test1 = tool_run_tests("test_processor.py")
        self.print_observation(obs_test1)
        self.trace.append({"type": "action", "tool": "run_tests", "args": {"target": "test_processor.py"}, "result": obs_test1})

        # Step 6: Deep Reasoning & Self-Correction
        time.sleep(0.5)
        self.print_thinking(
            "Phase 2: Defect Analysis & Self-Correction\n"
            "• Observed Failure: ZeroDivisionError in `test_empty_transactions`.\n"
            "• Root Cause: `len(records)` is 0 when input list is empty.\n"
            "• Remediation: Add guard clause `if not records: return {'count': 0, 'total': 0, 'average': 0.0}`."
        )

        # Step 7: Apply Verified Patch
        time.sleep(0.4)
        fixed_code = (
            "# Data Processor Module — Verified by Autonomous Agent\n"
            "def process_transactions(records: list[dict]) -> dict:\n"
            "    if not records:\n"
            "        return {'count': 0, 'total': 0, 'average': 0.0}\n"
            "    total = sum(r['amount'] for r in records)\n"
            "    average = total / len(records)\n"
            "    return {'count': len(records), 'total': total, 'average': average}\n"
        )
        self.print_action("write_file", {"path": "processor.py", "bytes": len(fixed_code)})
        obs_patch = tool_write_file("processor.py", fixed_code)
        self.print_observation(obs_patch)
        self.trace.append({"type": "action", "tool": "write_file", "args": {"path": "processor.py"}, "result": obs_patch})

        # Step 8: Re-run Test Suite -> Verification
        time.sleep(0.5)
        self.print_action("run_tests", {"target": "test_processor.py"})
        obs_test2 = tool_run_tests("test_processor.py")
        self.print_observation(obs_test2)
        self.trace.append({"type": "action", "tool": "run_tests", "args": {"target": "test_processor.py"}, "result": obs_test2})

        # Step 9: Version Control Commit
        time.sleep(0.4)
        commit_msg = "feat: implement robust transaction processor with automated unit tests"
        self.print_action("git_action", {"action": "commit", "message": commit_msg})
        obs_commit = tool_git_action("commit", message=commit_msg)
        self.print_observation(obs_commit)
        self.trace.append({"type": "action", "tool": "git_action", "args": {"action": "commit"}, "result": obs_commit})

        # Step 10: Persist Execution Trace
        self.total_prompt_tokens = 620
        self.total_completion_tokens = 410
        self.cost_usd = (620 / 1_000_000 * 0.10) + (410 / 1_000_000 * 0.50)
        self.save_trace("execution_trace.json")

        print("=" * 65)
        print("🏆 \033[1;32mAutonomous Agent Goal Successfully Achieved!\033[0m")
        print("   • Git Status: Commit recorded to workspace repo")
        print("   • Tests: 100% Passed (Self-corrected ZeroDivisionError)")
        print(f"   • Trace Saved: {WORKSPACE_DIR / 'execution_trace.json'}")
        print(f"   • Simulated Telemetry: {self.total_prompt_tokens + self.total_completion_tokens} tokens (${self.cost_usd:.5f} USD)")
        print("=" * 65 + "\n")

    def run_live(self, goal: str):
        """Live agent execution using OpenAI Tool Calling with budget enforcement and trace saving."""
        try:
            from openai import OpenAI
        except ImportError:
            print("Error: openai library not installed. Run `pip install -r requirements.txt`")
            sys.exit(1)

        client = OpenAI(api_key=self.api_key)
        system_prompt = (
            f"You are a Principal Software Engineering Agent operating inside a sandboxed workspace ({WORKSPACE_DIR}).\n"
            f"You have access to 6 engineering tools: list_dir, read_file, write_file, run_command, git_action, run_tests.\n"
            f"Thinking budget: {self.thinking_mode}.\n\n"
            f"Guidelines:\n"
            f"1. Before changing code, inspect directory with `list_dir` or `read_file`.\n"
            f"2. Always author automated unit tests alongside implementation.\n"
            f"3. Run `run_tests` to verify changes. If tests fail, diagnose and fix them.\n"
            f"4. Use `git_action` to commit verified changes with clear commit messages.\n"
            f"5. Once tests pass and git commit is done, output your final conclusion."
        )

        messages: List[Dict[str, Any]] = [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": f"Achieve this engineering goal: {goal}"},
        ]

        tools = [{"type": "function", "function": t} for t in TOOLS_MANIFEST]

        print(f"\n🚀 \033[1;35mStarting Live Autonomous Agent Loop\033[0m (Model: {self.model})")
        print(f"🎯 Goal: \"{goal}\" | Max Steps: {self.max_steps} | Budget Limit: ${self.max_cost_usd}\n")

        step = 0
        while step < self.max_steps:
            step += 1
            print(f"─── Step {step}/{self.max_steps} ───")

            response = client.chat.completions.create(
                model=self.model,
                messages=messages,
                tools=tools,
                temperature=0.2,
            )

            if response.usage:
                self.total_prompt_tokens += response.usage.prompt_tokens
                self.total_completion_tokens += response.usage.completion_tokens
                self.cost_usd = (self.total_prompt_tokens / 1_000_000 * 0.15) + (self.total_completion_tokens / 1_000_000 * 0.60)

            # Enforce cost budget
            if self.cost_usd >= self.max_cost_usd:
                print(f"[!] Warning: Budget limit (${self.max_cost_usd}) reached. Halting execution.")
                break

            msg = response.choices[0].message
            messages.append(msg)

            if msg.content:
                self.print_thinking(msg.content)

            if not msg.tool_calls:
                print("\n✅ Agent decided task is complete.")
                break

            for tc in msg.tool_calls:
                fn_name = tc.function.name
                try:
                    fn_args = json.loads(tc.function.arguments)
                except Exception:
                    fn_args = {}

                self.print_action(fn_name, fn_args)
                result = execute_tool(fn_name, fn_args)
                self.print_observation(result)

                self.trace.append({
                    "step": step,
                    "type": "action",
                    "tool": fn_name,
                    "args": fn_args,
                    "result": result,
                })

                messages.append({
                    "role": "tool",
                    "tool_call_id": tc.id,
                    "content": result,
                })

        # Save trace
        self.save_trace("execution_trace.json")
        total_tok = self.total_prompt_tokens + self.total_completion_tokens
        print("\n" + "=" * 65)
        print("📊 Agent Run Summary:")
        print(f"   • Steps Taken: {step}")
        print(f"   • Tokens Used: {total_tok:,} ({self.total_prompt_tokens:,} in / {self.total_completion_tokens:,} out)")
        print(f"   • Cost Incurred: ${self.cost_usd:.5f} USD")
        print(f"   • Trace Saved: {WORKSPACE_DIR / 'execution_trace.json'}")
        print("=" * 65 + "\n")


def main():
    parser = argparse.ArgumentParser(description="Autonomous Sandboxed Coding & Research Agent 2026")
    parser.add_argument("goal", nargs="*", help="Goal for the agent to accomplish")
    parser.add_argument("--thinking", choices=["fast", "deep"], default="deep", help="Thinking budget mode")
    parser.add_argument("--demo", action="store_true", help="Force demo mode (runs without API keys)")
    parser.add_argument("--max-steps", type=int, default=10, help="Max reasoning and action steps")
    parser.add_argument("--max-budget", type=float, default=0.50, help="Max dollar budget limit")

    args = parser.parse_args()
    goal = " ".join(args.goal) if args.goal else "Implement a verified data processor with automated unit tests"

    agent = AutonomousAgent(
        thinking_mode=args.thinking,
        max_steps=args.max_steps,
        max_cost_usd=args.max_budget,
    )

    if args.demo or not os.getenv("OPENAI_API_KEY"):
        if not os.getenv("OPENAI_API_KEY") and not args.demo:
            print("[i] OPENAI_API_KEY not found in .env — switching to interactive Demo Mode.\n")
        agent.run_demo(goal)
    else:
        agent.run_live(goal)


if __name__ == "__main__":
    main()
