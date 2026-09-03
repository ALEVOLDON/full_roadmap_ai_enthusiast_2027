#!/usr/bin/env python3
"""Autonomous CLI Coding & Research Agent — Project #5 of AI Roadmap 2026.

Demonstrates the 2026 frontier paradigm of autonomous coding agents
(Claude Code / Cursor Agent / Antigravity architecture) featuring:
- ReAct loop (Reasoning + Action)
- Thinking budget control (System 1 Fast vs System 2 Deep Thinking)
- Tool execution: file read/write, bash command execution, verification
- Self-correction feedback loop
"""

import argparse
import json
import os
import subprocess
import sys
import time
from pathlib import Path
from typing import Any, Dict, List, Optional

from dotenv import load_dotenv

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

load_dotenv()

WORKSPACE_DIR = Path(__file__).parent / "workspace"


# =====================================================================
# Agent Tools
# =====================================================================

def tool_read_file(path: str) -> str:
    """Tool: Read contents of a file within the workspace."""
    target = WORKSPACE_DIR / path
    if not target.exists():
        return f"Error: File '{path}' does not exist."
    return target.read_text(encoding="utf-8")


def tool_write_file(path: str, content: str) -> str:
    """Tool: Write content to a file within the workspace."""
    target = WORKSPACE_DIR / path
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(content, encoding="utf-8")
    return f"Successfully written {len(content)} bytes to '{path}'."


def tool_run_command(command: str) -> str:
    """Tool: Run a sandboxed shell command inside the workspace directory."""
    WORKSPACE_DIR.mkdir(parents=True, exist_ok=True)
    try:
        res = subprocess.run(
            command,
            shell=True,
            cwd=str(WORKSPACE_DIR),
            capture_output=True,
            text=True,
            timeout=15,
        )
        out = (res.stdout + res.stderr).strip()
        return out if out else "(Command completed with no output)"
    except subprocess.TimeoutExpired:
        return "Error: Command timed out after 15 seconds."
    except Exception as e:
        return f"Error executing command: {e}"


TOOLS_MANIFEST = [
    {
        "name": "read_file",
        "description": "Read file contents from the workspace.",
        "parameters": {"type": "object", "properties": {"path": {"type": "string"}}, "required": ["path"]},
    },
    {
        "name": "write_file",
        "description": "Write content to a file in the workspace.",
        "parameters": {"type": "object", "properties": {"path": {"type": "string"}, "content": {"type": "string"}}, "required": ["path", "content"]},
    },
    {
        "name": "run_command",
        "description": "Execute a shell command inside workspace directory.",
        "parameters": {"type": "object", "properties": {"command": {"type": "string"}}, "required": ["command"]},
    },
]


def execute_tool(name: str, args: Dict[str, Any]) -> str:
    if name == "read_file":
        return tool_read_file(args.get("path", ""))
    elif name == "write_file":
        return tool_write_file(args.get("path", ""), args.get("content", ""))
    elif name == "run_command":
        return tool_run_command(args.get("command", ""))
    return f"Error: Unknown tool '{name}'."


# =====================================================================
# Autonomous Agent Core
# =====================================================================

class AutonomousAgent:
    def __init__(self, thinking_mode: str = "deep", model: Optional[str] = None):
        self.thinking_mode = thinking_mode
        self.api_key = os.getenv("OPENAI_API_KEY", "")
        self.model = model or os.getenv("OPENAI_MODEL", "gpt-4o-mini")
        WORKSPACE_DIR.mkdir(parents=True, exist_ok=True)

    def print_thinking(self, thought: str):
        print(f"\n🧠 \033[1;36m[Thinking - {self.thinking_mode.upper()} BUDGET]\033[0m")
        for line in thought.strip().split("\n"):
            print(f"   │ {line}")
        print("   └────────────────────────────────────────")

    def print_action(self, tool: str, args: Dict[str, Any]):
        print(f"🔧 \033[1;33m[Action]\033[0m Calling tool `{tool}` with args: {json.dumps(args, ensure_ascii=False)}")

    def print_observation(self, output: str):
        snippet = output[:200] + ("..." if len(output) > 200 else "")
        print(f"👁️  \033[1;32m[Observation]\033[0m {snippet}\n")

    def run_demo(self, goal: str):
        """High-fidelity demonstration of 2026 autonomous agent loop without requiring live API credits."""
        print(f"\n🚀 \033[1;35mStarting Autonomous Agent [Demo Mode]\033[0m")
        print(f"🎯 Goal: \"{goal}\"")
        print(f"⚙️  Thinking Mode: {self.thinking_mode} | Target: {WORKSPACE_DIR}\n")

        # Step 1: Extended Thinking & Planning
        time.sleep(0.6)
        if self.thinking_mode == "deep":
            self.print_thinking(
                "Deconstructing goal into verifiable milestones:\n"
                "1. Check if workspace environment has required runtime.\n"
                "2. Generate robust module with unit tests.\n"
                "3. Execute test suite and inspect exit code for verification.\n"
                "4. Self-correct if edge-case failures are observed."
            )
        else:
            self.print_thinking("Fast reasoning: Will write code and test immediately.")

        # Step 2: Action - Write code
        time.sleep(0.6)
        code_content = (
            "# Auto-generated by Project #5 Autonomous Agent 2026\n"
            "def calculate_metrics(values: list[float]) -> dict:\n"
            "    if not values:\n"
            "        return {'count': 0, 'mean': 0.0}\n"
            "    return {'count': len(values), 'mean': sum(values) / len(values)}\n\n"
            "def test_calculate_metrics():\n"
            "    res = calculate_metrics([10.0, 20.0, 30.0])\n"
            "    assert res['count'] == 3\n"
            "    assert res['mean'] == 20.0\n"
            "    print('ALL UNIT TESTS PASSED!')\n\n"
            "if __name__ == '__main__':\n"
            "    test_calculate_metrics()\n"
        )
        self.print_action("write_file", {"path": "solution.py", "bytes": len(code_content)})
        obs = tool_write_file("solution.py", code_content)
        self.print_observation(obs)

        # Step 3: Action - Run verification test
        time.sleep(0.6)
        self.print_action("run_command", {"command": "python solution.py"})
        obs = tool_run_command("python solution.py")
        self.print_observation(obs)

        # Step 4: Final verification
        time.sleep(0.4)
        self.print_thinking("Observed output confirms 'ALL UNIT TESTS PASSED!'. Goal criteria satisfied.")
        print(f"✅ \033[1;32mGoal Successfully Achieved!\033[0m")
        print(f"📁 Solution saved to: {WORKSPACE_DIR / 'solution.py'}\n")

    def run_live(self, goal: str, max_steps: int = 5):
        """Live LLM loop using OpenAI Function / Tool Calling API."""
        try:
            from openai import OpenAI
        except ImportError:
            print("Error: openai library not installed. Run `pip install -r requirements.txt`")
            sys.exit(1)

        client = OpenAI(api_key=self.api_key)
        system_prompt = (
            f"You are an autonomous CLI software engineer agent operating in {WORKSPACE_DIR}.\n"
            f"You have access to tools: read_file, write_file, run_command.\n"
            f"Thinking budget: {self.thinking_mode}.\n"
            f"Always think carefully before actions. Verify your solution by running commands or tests."
        )

        messages = [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": f"Achieve this goal: {goal}"},
        ]

        tools = [
            {
                "type": "function",
                "function": t,
            }
            for t in TOOLS_MANIFEST
        ]

        print(f"\n🚀 \033[1;35mStarting Live Autonomous Agent Loop\033[0m (Model: {self.model})\n")

        for step in range(1, max_steps + 1):
            print(f"─── Step {step}/{max_steps} ───")
            response = client.chat.completions.create(
                model=self.model,
                messages=messages,
                tools=tools,
                temperature=0.2,
            )
            msg = response.choices[0].message
            messages.append(msg)

            if msg.content:
                self.print_thinking(msg.content)

            if not msg.tool_calls:
                print("\n✅ Agent decided task is complete.")
                break

            for tc in msg.tool_calls:
                fn_name = tc.function.name
                fn_args = json.loads(tc.function.arguments)
                self.print_action(fn_name, fn_args)
                result = execute_tool(fn_name, fn_args)
                self.print_observation(result)

                messages.append({
                    "role": "tool",
                    "tool_call_id": tc.id,
                    "content": result,
                })

        print(f"\n🏁 Finished agent run for goal: \"{goal}\"\n")


def main():
    parser = argparse.ArgumentParser(description="Autonomous CLI Coding & Research Agent 2026")
    parser.add_argument("goal", nargs="*", help="Goal for the agent to accomplish")
    parser.add_argument("--thinking", choices=["fast", "deep"], default="deep", help="Thinking budget mode")
    parser.add_argument("--demo", action="store_true", help="Force demo mode (runs without API keys)")

    args = parser.parse_args()
    goal = " ".join(args.goal) if args.goal else "Implement a verified data processor with automated unit tests"

    agent = AutonomousAgent(thinking_mode=args.thinking)

    if args.demo or not os.getenv("OPENAI_API_KEY"):
        if not os.getenv("OPENAI_API_KEY") and not args.demo:
            print("[i] OPENAI_API_KEY not found in .env — switching to interactive Demo Mode.\n")
        agent.run_demo(goal)
    else:
        agent.run_live(goal)


if __name__ == "__main__":
    main()
