#!/usr/bin/env python3
"""Realtime Multimodal Voice & Vision Agent — Bonus Project #6 (AI Roadmap 2027).

Demonstrates:
- Multimodal input handling (voice transcript + visual frame metadata + text)
- Safe read-only tool execution vs. Human-in-the-Loop (HITL) approval gates
- Dual mode: `--demo` offline walkthrough and Live Gemini API (`gemini-3.6-flash`)
"""

import argparse
import json
import os
import sys
import time
import urllib.request
from typing import Any, Dict, List
from dotenv import load_dotenv

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

load_dotenv()

HIGH_IMPACT_TOOLS = {"deploy_release", "send_invoice", "delete_records"}


def check_hitl_policy(tool_name: str, auto_approve: bool = False) -> bool:
    """Enforce Human-in-the-Loop approval for high-impact actions."""
    if tool_name not in HIGH_IMPACT_TOOLS:
        return True
    if auto_approve:
        print(f"   [HITL] Approval gate passed (--auto-approve) for `{tool_name}`.")
        return True
    print(f"   [HITL] Blocked `{tool_name}` — requires explicit human approval.")
    return False


def call_gemini_live(prompt: str) -> str:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise ValueError("GEMINI_API_KEY not found in .env")
    model = os.getenv("GEMINI_MODEL", "gemini-3.6-flash")
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
    payload = {
        "contents": [{"parts": [{"text": f"You are a concise multimodal operations copilot.\n\n{prompt}"}]}]
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    return data["candidates"][0]["content"]["parts"][0]["text"]


def run_demo(auto_approve: bool = False) -> Dict[str, Any]:
    """Run zero-dependency multimodal + HITL demonstration."""
    start = time.time()
    print("\n" + "=" * 65)
    print("🎙️  Realtime Multimodal Agent — Guided Sandbox Demo (2027)")
    print("=" * 65)

    turns: List[Dict[str, Any]] = [
        {
            "modality": "VOICE + SCREEN_FRAME",
            "input": "Check the staging latency spike on this dashboard screenshot and prepare a hotfix deploy.",
            "tool": "inspect_metrics",
            "result": "p95 latency: 1,420ms (cache hit rate dropped to 18% after config change).",
        },
        {
            "modality": "ACTION_PROPOSAL",
            "input": "Roll back cache TTL config and trigger staging release.",
            "tool": "deploy_release",
            "result": "Staging hotfix v2.4.1 deployed; p95 latency recovered to 145ms.",
        },
    ]

    executed = []
    for idx, turn in enumerate(turns, 1):
        print(f"\n[Turn {idx} | {turn['modality']}]")
        print(f"  User: {turn['input']}")
        allowed = check_hitl_policy(turn["tool"], auto_approve=auto_approve)
        if allowed:
            print(f"  Tool `{turn['tool']}` -> {turn['result']}")
            executed.append({"tool": turn["tool"], "status": "executed"})
        else:
            executed.append({"tool": turn["tool"], "status": "awaiting_human_approval"})

    elapsed = round(time.time() - start, 3)
    summary = {
        "mode": "demo",
        "turns": len(turns),
        "actions": executed,
        "elapsed_sec": elapsed,
    }
    print("\n" + "-" * 65)
    print(f"📊 Session Summary: {len(turns)} multimodal turns | {elapsed}s | HITL enforced")
    print("=" * 65 + "\n")
    return summary


def main() -> int:
    parser = argparse.ArgumentParser(description="Realtime Multimodal Voice & Vision Agent")
    parser.add_argument("--demo", action="store_true", help="Run zero-dependency multimodal sandbox demo")
    parser.add_argument("--auto-approve", action="store_true", help="Approve HITL actions in demo mode")
    parser.add_argument("--prompt", type=str, default="", help="Prompt for Live Gemini API mode")
    args = parser.parse_args()

    if args.demo or not os.getenv("GEMINI_API_KEY"):
        if not args.demo and not os.getenv("GEMINI_API_KEY"):
            print("[i] GEMINI_API_KEY not set — running in --demo mode.")
        run_demo(auto_approve=args.auto_approve)
        return 0

    prompt = args.prompt or "Summarize key guardrails for a realtime voice & vision AI agent."
    print(call_gemini_live(prompt))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
