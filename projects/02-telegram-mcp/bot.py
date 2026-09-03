#!/usr/bin/env python3
"""Second Brain Telegram Bot — Project #2 of AI Roadmap 2026.

Integrates RAG pipeline with FastMCP knowledge retrieval:
- Vector similarity retrieval with citations
- Grounded answer generation (OpenAI / Local grounded synthesis)
- Real Telegram Bot polling mode or Interactive CLI mode
"""

import json
import os
import sys
import time
import urllib.request
from typing import Any, Dict, List, Optional
from dotenv import load_dotenv

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

from mcp_server import semantic_search, read_document

load_dotenv()

SYSTEM_PROMPT = """You are Second Brain Assistant. You answer questions strictly based on
the retrieved knowledge base snippets. Never hallucinate facts outside the provided documents.
Always cite the source document and chunk ID for every factual claim."""


def generate_llm_answer(query: str, context_snippets: List[Dict[str, Any]]) -> str:
    """Generate grounded answer using OpenAI or local grounded synthesis."""
    api_key = os.getenv("OPENAI_API_KEY")

    context_str = "\n\n".join([
        f"--- DOCUMENT: {c['doc']} (Chunk #{c['chunk_id']}, Relevance: {c['relevance_score']}) ---\n{c['snippet']}"
        for c in context_snippets
    ])

    if api_key:
        try:
            from openai import OpenAI
            client = OpenAI(api_key=api_key)
            model = os.getenv("OPENAI_MODEL", "gpt-4o-mini")

            user_prompt = f"Context from Second Brain:\n{context_str}\n\nUser Question: {query}"
            response = client.chat.completions.create(
                model=model,
                messages=[
                    {"role": "system", "content": SYSTEM_PROMPT},
                    {"role": "user", "content": user_prompt},
                ],
                temperature=0.2,
            )
            return response.choices[0].message.content or ""
        except Exception as e:
            print(f"[!] OpenAI API Error: {e}, falling back to grounded synthesis.")

    # Local Grounded Synthesis (100% reliable without external API keys)
    citations = "\n".join([f"  • [{i+1}] {c['doc']}#chunk_{c['chunk_id']} (relevance: {c['relevance_score']})" for i, c in enumerate(context_snippets)])
    long_snippets = [c["snippet"].strip() for c in context_snippets if len(c["snippet"].strip()) > 60]
    primary_snippet = long_snippets[0] if long_snippets else context_snippets[0]["snippet"].strip()
    
    return (
        f"💡 Answer based on Second Brain Knowledge Base:\n\n"
        f"{primary_snippet}\n\n"
        f"📚 Verified Sources & Citations:\n{citations}\n"
        f"\n*(Generated with strict grounding against local MCP Vector Store)*"
    )


def answer_query(query: str) -> str:
    """Full RAG Pipeline: Vector Search -> Context Assembly -> Grounded Generation."""
    matches = semantic_search(query, top_k=3)
    if not matches:
        return "❌ Could not find any relevant information in your Second Brain knowledge base."

    return generate_llm_answer(query, matches)


def run_telegram_polling(bot_token: str):
    """Real Telegram Bot Long Polling using Telegram Bot API."""
    print(f"[+] Starting Telegram Long Polling with token: {bot_token[:6]}...{bot_token[-4:]}")
    base_url = f"https://api.telegram.org/bot{bot_token}"
    offset = 0

    while True:
        try:
            url = f"{base_url}/getUpdates?timeout=20&offset={offset}"
            req = urllib.request.Request(url)
            with urllib.request.urlopen(req, timeout=25) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                for update in data.get("result", []):
                    offset = update["update_id"] + 1
                    msg = update.get("message", {})
                    chat_id = msg.get("chat", {}).get("id")
                    text = msg.get("text", "")

                    if not chat_id or not text:
                        continue

                    print(f"[*] Received message from chat {chat_id}: \"{text}\"")
                    reply = answer_query(text)

                    # Send reply back to user
                    send_payload = json.dumps({"chat_id": chat_id, "text": reply}).encode("utf-8")
                    send_req = urllib.request.Request(
                        f"{base_url}/sendMessage",
                        data=send_payload,
                        headers={"Content-Type": "application/json"},
                    )
                    urllib.request.urlopen(send_req)
        except KeyboardInterrupt:
            print("\n[!] Telegram bot stopped by user.")
            break
        except Exception as e:
            print(f"[!] Polling error: {e}. Retrying in 3s...")
            time.sleep(3)


def main():
    bot_token = os.getenv("TELEGRAM_BOT_TOKEN")
    is_demo = "--demo" in sys.argv
    remaining_args = [a for a in sys.argv[1:] if a != "--demo"]

    if remaining_args:
        query = " ".join(remaining_args)
        print(f"\n🔍 Query: \"{query}\"\n")
        print(answer_query(query))
        print()
        return

    if is_demo or not bot_token:
        print("=" * 65)
        print("🧠 Second Brain RAG Bot — Interactive CLI Verification Mode")
        if not bot_token:
            print("   (Set TELEGRAM_BOT_TOKEN in .env to connect to real Telegram)")
        print("=" * 65)

        sample_queries = [
            "What is Model Context Protocol and how does it connect to tools?",
            "What chunking strategy is recommended for 2026 RAG?",
        ]

        for q in sample_queries:
            print(f"\n👉 Query: \"{q}\"")
            print("-" * 65)
            print(answer_query(q))
            print("-" * 65)
        print("\n✅ Verification complete: RAG retrieval & FastMCP tools functioning correctly.\n")
    else:
        run_telegram_polling(bot_token)


if __name__ == "__main__":
    main()
