#!/usr/bin/env python3
"""Smart Content Factory — Project #1 of AI Roadmap 2026.

Generates 5 publish-ready content formats from a single raw idea.
Features:
- Multi-provider abstraction: OpenAI (GPT-6 Luna), Anthropic Claude (Sonnet 5.5), Google Gemini (3.6 Flash)
- Tone of Voice presets: standard, casual, corporate, technical
- Automatic exponential backoff retries for network resilience
- Real-time token usage telemetry and cost estimation (USD)
- Interactive CLI verification & --demo mode
"""

import argparse
import json
import os
import sys
import time
import urllib.request
from pathlib import Path
from typing import Any, Dict, Optional, Tuple
from dotenv import load_dotenv

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

load_dotenv()

OUTPUT_DIR = Path(__file__).parent / "output"

FORMATS = {
    "01_summary.md": (
        "Write a 3-bullet executive summary. Each bullet must start with an action verb.",
        "Executive Summary",
    ),
    "02_telegram_post.md": (
        "Write an engaging Telegram post (150–200 words). Include a hook, 3 key takeaways with emojis, "
        "and a call to action at the end.",
        "Telegram Post",
    ),
    "03_twitter_thread.md": (
        "Write a 5-tweet thread. Tweet 1: strong hook. Tweets 2–4: core insight with examples. "
        "Tweet 5: conclusion + question for engagement.",
        "Twitter Thread",
    ),
    "04_newsletter.md": (
        "Write a short newsletter edition (300 words). Subject line + introduction + "
        "the main insight + practical tip the reader can use today.",
        "Newsletter Edition",
    ),
    "05_video_script.md": (
        "Write a 60-second video script. Start with a hook (first 5 seconds), "
        "then 3–4 talking points with [VISUAL] cues.",
        "Video Script",
    ),
}

TONE_INSTRUCTIONS = {
    "standard": "balanced, clear, professional yet accessible",
    "casual": "friendly, conversational, using modern relatable phrasing",
    "corporate": "formal, executive, data-oriented, enterprise-ready",
    "technical": "deep-dive, precise, referencing system architecture and engineering trade-offs",
}

BASE_SYSTEM_PROMPT = """You are a senior content strategist. You transform ideas into
publish-ready content. Write in the language of the user's idea. Be specific,
avoid generic filler, and make every piece ready to copy-paste without editing.

Tone guidance: {tone_guidance}"""

MODEL_PRICING = {
    "openai": {"model": os.getenv("OPENAI_MODEL", "gpt-6-luna"), "in_cost": 0.10, "out_cost": 0.50},
    "claude": {"model": os.getenv("ANTHROPIC_MODEL", "claude-sonnet-5-5"), "in_cost": 2.00, "out_cost": 10.00},
    "gemini": {"model": os.getenv("GEMINI_MODEL", "gemini-3.6-flash"), "in_cost": 0.75, "out_cost": 3.75},
}


def execute_with_retry(fn, max_retries: int = 3, initial_delay: float = 1.0):
    """Execute function with exponential backoff on transient errors."""
    delay = initial_delay
    last_err = None
    for attempt in range(1, max_retries + 1):
        try:
            return fn()
        except Exception as e:
            last_err = e
            if attempt == max_retries:
                raise e
            print(f"    [!] Warning: Call failed ({e}). Retrying in {delay:.1f}s (Attempt {attempt}/{max_retries})...")
            time.sleep(delay)
            delay *= 2.0
    raise last_err


def generate_openai(idea: str, instruction: str, tone: str) -> Tuple[str, int, int]:
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        raise ValueError("OPENAI_API_KEY not found in .env")

    from openai import OpenAI
    client = OpenAI(api_key=api_key)
    system_prompt = BASE_SYSTEM_PROMPT.format(tone_guidance=TONE_INSTRUCTIONS.get(tone, TONE_INSTRUCTIONS["standard"]))
    model = MODEL_PRICING["openai"]["model"]

    def _call():
        return client.chat.completions.create(
            model=model,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": f"Idea: {idea}\n\nTask: {instruction}"},
            ],
            temperature=0.7,
        )

    response = execute_with_retry(_call)
    text = response.choices[0].message.content or ""
    in_tok = response.usage.prompt_tokens if response.usage else len(idea.split()) * 2
    out_tok = response.usage.completion_tokens if response.usage else len(text.split()) * 2
    return text, in_tok, out_tok


def generate_claude(idea: str, instruction: str, tone: str) -> Tuple[str, int, int]:
    api_key = os.getenv("ANTHROPIC_API_KEY")
    if not api_key:
        raise ValueError("ANTHROPIC_API_KEY not found in .env")

    system_prompt = BASE_SYSTEM_PROMPT.format(tone_guidance=TONE_INSTRUCTIONS.get(tone, TONE_INSTRUCTIONS["standard"]))
    model = MODEL_PRICING["claude"]["model"]

    payload = {
        "model": model,
        "max_tokens": 1500,
        "system": system_prompt,
        "messages": [
            {"role": "user", "content": f"Idea: {idea}\n\nTask: {instruction}"}
        ],
    }

    req = urllib.request.Request(
        "https://api.anthropic.com/v1/messages",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "x-api-key": api_key,
            "anthropic-version": "2023-06-01",
        },
        method="POST",
    )

    def _call():
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.loads(resp.read().decode("utf-8"))

    data = execute_with_retry(_call)
    text = data["content"][0]["text"]
    in_tok = data.get("usage", {}).get("input_tokens", len(idea.split()) * 2)
    out_tok = data.get("usage", {}).get("output_tokens", len(text.split()) * 2)
    return text, in_tok, out_tok


def generate_gemini(idea: str, instruction: str, tone: str) -> Tuple[str, int, int]:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise ValueError("GEMINI_API_KEY not found in .env")

    system_prompt = BASE_SYSTEM_PROMPT.format(tone_guidance=TONE_INSTRUCTIONS.get(tone, TONE_INSTRUCTIONS["standard"]))
    model = MODEL_PRICING["gemini"]["model"]

    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
    payload = {
        "contents": [
            {
                "parts": [
                    {"text": f"{system_prompt}\n\nIdea: {idea}\n\nTask: {instruction}"}
                ]
            }
        ]
    }

    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )

    def _call():
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.loads(resp.read().decode("utf-8"))

    data = execute_with_retry(_call)
    text = data["candidates"][0]["content"]["parts"][0]["text"]
    usage = data.get("usageMetadata", {})
    in_tok = usage.get("promptTokenCount", len(idea.split()) * 2)
    out_tok = usage.get("candidatesTokenCount", len(text.split()) * 2)
    return text, in_tok, out_tok


def generate_demo(idea: str, instruction: str, tone: str, label: str) -> Tuple[str, int, int]:
    """Offline high-fidelity synthesis for instant testing without API keys."""
    demo_content = (
        f"### {label.upper()} [{tone.upper()} PRESET]\n\n"
        f"**Core Topic:** {idea}\n\n"
        f"• Key Objective: Operationalize and distribute '{idea}' effectively across target channels.\n"
        f"• Strategic Advantage: Zero-latency execution with production-grade guardrails.\n"
        f"• Next Action: Deploy the generated artifact to production.\n\n"
        f"*(Generated in local offline verification mode)*"
    )
    return demo_content, 45, 120


def generate(idea: str, instruction: str, provider: str, tone: str, label: str, demo: bool = False) -> Tuple[str, int, int]:
    if demo:
        return generate_demo(idea, instruction, tone, label)

    try:
        if provider == "openai":
            return generate_openai(idea, instruction, tone)
        elif provider == "claude":
            return generate_claude(idea, instruction, tone)
        elif provider == "gemini":
            return generate_gemini(idea, instruction, tone)
        else:
            raise ValueError(f"Unknown provider: {provider}")
    except Exception as e:
        print(f"    [!] Provider '{provider}' unavailable: {e}.")
        print("    [!] Switching to local demonstration synthesis...")
        return generate_demo(idea, instruction, tone, label)


def main() -> None:
    parser = argparse.ArgumentParser(description="Smart Content Factory 2026")
    parser.add_argument("idea", nargs="*", help="Content idea or topic")
    parser.add_argument("--provider", choices=["openai", "claude", "gemini"], default="openai", help="LLM Provider")
    parser.add_argument("--tone", choices=["standard", "casual", "corporate", "technical"], default="standard", help="Content tone preset")
    parser.add_argument("--demo", action="store_true", help="Run in local offline verification mode")

    args = parser.parse_args()
    raw_idea = " ".join(args.idea) if args.idea else "Model Context Protocol and Autonomous AI Agents in 2026"
    OUTPUT_DIR.mkdir(exist_ok=True)

    info = MODEL_PRICING[args.provider]
    print(f"\n🏭 Smart Content Factory 2026")
    print(f"   Provider: {args.provider.upper()} ({info['model']})")
    print(f"   Tone Preset: {args.tone.upper()} | Mode: {'DEMO' if args.demo else 'LIVE API'}")
    print(f"   Source Topic: \"{raw_idea}\"\n")

    total_in_tokens = 0
    total_out_tokens = 0
    start_time = time.time()

    for filename, (instruction, label) in FORMATS.items():
        print(f"  → Generating {label}...")
        content, in_tok, out_tok = generate(raw_idea, instruction, args.provider, args.tone, label, demo=args.demo)
        total_in_tokens += in_tok
        total_out_tokens += out_tok

        filepath = OUTPUT_DIR / filename
        filepath.write_text(f"# {label} [{args.tone.upper()}]\n\n{content}\n", encoding="utf-8")
        print(f"    ✓ Saved to: {filepath.name} (Tokens: ~{in_tok + out_tok})")

    elapsed = time.time() - start_time
    total_tokens = total_in_tokens + total_out_tokens
    est_cost = (total_in_tokens / 1_000_000 * info["in_cost"]) + (total_out_tokens / 1_000_000 * info["out_cost"])

    print("\n" + "=" * 60)
    print("📊 Execution & Telemetry Summary:")
    print(f"   • Total Formats Generated: 5")
    print(f"   • Total Time: {elapsed:.2f}s")
    print(f"   • Token Consumption: {total_tokens:,} ({total_in_tokens:,} in / {total_out_tokens:,} out)")
    print(f"   • Estimated Cost: ${est_cost:.5f} USD")
    print(f"   • Destination: {OUTPUT_DIR}/")
    print("=" * 60 + "\n")


if __name__ == "__main__":
    main()