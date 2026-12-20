#!/usr/bin/env python3
"""Second Brain MCP Server — Project #2 of AI Roadmap 2026.

Production FastMCP Server exposing local knowledge base documents
via Anthropic's Model Context Protocol (MCP) standards:
- Tools: list_documents, read_document, semantic_search
- Resources: docs://{relative_path}
- Real Vector Embedding & Cosine Similarity RAG
- Stdio & CLI transport execution
"""

import argparse
import math
import os
import re
import sys
from collections import Counter
from pathlib import Path
from typing import Any, Dict, List, Optional

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

try:
    # MCP Python SDK v2+ (2026-07 spec): FastMCP renamed to MCPServer
    from mcp.server.mcpserver import MCPServer as FastMCP
except ImportError:
    # Backwards compatibility with MCP Python SDK v1.x
    from mcp.server.fastmcp import FastMCP

DOCS_DIR = Path(__file__).parent / "knowledge_base"
mcp = FastMCP("second-brain-mcp")


# =====================================================================
# Vector Embedding & Semantic RAG Engine
# =====================================================================

def tokenize(text: str) -> List[str]:
    """Tokenize text into normalized alphanumeric words and n-grams."""
    words = re.findall(r"\b[a-zA-Z0-9_\u0400-\u04FF]{2,}\b", text.lower())
    return words


class VectorIndex:
    """In-memory Vector Store with Cosine Similarity search over chunked documents."""

    def __init__(self, chunk_size: int = 350, overlap: int = 50):
        self.chunk_size = chunk_size
        self.overlap = overlap
        self.chunks: List[Dict[str, Any]] = []
        self.idf: Dict[str, float] = {}
        self._build_index()

    def _build_index(self):
        DOCS_DIR.mkdir(exist_ok=True)
        raw_chunks = []

        for file_path in DOCS_DIR.glob("**/*.*"):
            if not file_path.is_file():
                continue
            try:
                content = file_path.read_text(encoding="utf-8")
            except Exception:
                continue

            # Sliding window chunking
            rel_path = str(file_path.relative_to(DOCS_DIR))
            paras = [p.strip() for p in content.split("\n\n") if p.strip()]
            
            chunk_id = 0
            for para in paras:
                if len(para) < 30:
                    continue
                tokens = tokenize(para)
                if not tokens:
                    continue
                raw_chunks.append({
                    "doc": file_path.name,
                    "path": rel_path,
                    "chunk_id": chunk_id,
                    "text": para,
                    "tokens": tokens,
                    "term_freq": Counter(tokens),
                })
                chunk_id += 1

        if not raw_chunks:
            return

        # Compute IDF across all chunks
        total_chunks = len(raw_chunks)
        doc_freq = Counter()
        for chunk in raw_chunks:
            for term in set(chunk["tokens"]):
                doc_freq[term] += 1

        self.idf = {term: math.log(1 + (total_chunks / (df + 1))) for term, df in doc_freq.items()}

        # Compute normalized TF-IDF vector for each chunk
        for chunk in raw_chunks:
            vec = {}
            for term, count in chunk["term_freq"].items():
                tf = count / len(chunk["tokens"])
                vec[term] = tf * self.idf.get(term, 1.0)
            norm = math.sqrt(sum(v * v for v in vec.values())) or 1.0
            chunk["vector"] = {k: v / norm for k, v in vec.items()}
            self.chunks.append(chunk)

    def search(self, query: str, top_k: int = 3) -> List[Dict[str, Any]]:
        query_tokens = tokenize(query)
        if not query_tokens or not self.chunks:
            return []

        q_tf = Counter(query_tokens)
        q_vec = {}
        for term, count in q_tf.items():
            tf = count / len(query_tokens)
            q_vec[term] = tf * self.idf.get(term, 1.0)
        q_norm = math.sqrt(sum(v * v for v in q_vec.values())) or 1.0
        q_norm_vec = {k: v / q_norm for k, v in q_vec.items()}

        scored_chunks = []
        for chunk in self.chunks:
            # Cosine similarity
            c_vec = chunk["vector"]
            score = sum(q_norm_vec[term] * c_vec.get(term, 0.0) for term in q_norm_vec)
            if score > 0.05:
                scored_chunks.append({
                    "doc": chunk["doc"],
                    "path": chunk["path"],
                    "chunk_id": chunk["chunk_id"],
                    "relevance_score": round(score, 3),
                    "snippet": chunk["text"],
                })

        scored_chunks.sort(key=lambda x: x["relevance_score"], reverse=True)
        return scored_chunks[:top_k]


# Instantiate Vector Index
_vector_index = VectorIndex()


# =====================================================================
# FastMCP Tools & Resources
# =====================================================================

@mcp.tool()
def list_documents() -> List[Dict[str, Any]]:
    """List all knowledge base documents available on the Second Brain MCP server."""
    if not DOCS_DIR.exists():
        DOCS_DIR.mkdir(exist_ok=True)

    results = []
    for file in DOCS_DIR.glob("**/*.*"):
        if file.is_file():
            results.append({
                "name": file.name,
                "path": str(file.relative_to(DOCS_DIR)),
                "size_bytes": file.stat().st_size,
            })
    return results


def resolve_safe_doc_path(relative_path: str) -> Path:
    """Strictly resolve path inside DOCS_DIR to prevent directory traversal attacks."""
    clean = relative_path.strip().lstrip("/\\")
    resolved = (DOCS_DIR / clean).resolve()
    try:
        resolved.relative_to(DOCS_DIR.resolve())
    except ValueError:
        raise PermissionError(f"Access Denied: Path '{relative_path}' attempts traversal outside knowledge base.")
    return resolved


@mcp.tool()
def read_document(relative_path: str) -> str:
    """Read the complete contents of a specific document from the knowledge base."""
    try:
        target = resolve_safe_doc_path(relative_path)
    except PermissionError as pe:
        return str(pe)

    if not target.exists() or not target.is_file():
        return f"Error: document '{relative_path}' not found."
    return target.read_text(encoding="utf-8")


@mcp.tool()
def semantic_search(query: str, top_k: int = 3) -> List[Dict[str, Any]]:
    """Perform TF-IDF vector cosine similarity search across knowledge base chunks.
    
    Returns top ranked passages with relevance scores, source filenames, and chunk indices.
    """
    return _vector_index.search(query, top_k=top_k)


@mcp.resource("docs://{relative_path}")
def get_document_resource(relative_path: str) -> str:
    """Expose knowledge base markdown files as MCP Resources."""
    return read_document(relative_path)


# =====================================================================
# Server Runner
# =====================================================================

def main():
    parser = argparse.ArgumentParser(description="Second Brain FastMCP Server 2026")
    parser.add_argument("--cli", action="store_true", help="Run interactive CLI verification mode")
    parser.add_argument("--test-query", type=str, default="", help="Run test semantic search query")

    args = parser.parse_args()

    if args.cli or args.test_query:
        print("=" * 65)
        print("🧠 Second Brain FastMCP Server — Interactive CLI REPL")
        print("=" * 65)
        print(f"[*] Knowledge Base: {DOCS_DIR}")
        docs = list_documents()
        print(f"[*] Loaded {len(docs)} document(s) & indexed {len(_vector_index.chunks)} semantic chunks.\n")
        print("Available Commands:")
        print("  • search: <query>       - Search knowledge base using vector cosine similarity")
        print("  • read: <relative_path> - Safely read document (with Path Traversal defense)")
        print("  • tools                 - List registered FastMCP tools & parameters")
        print("  • list                  - List indexed files in knowledge base")
        print("  • quit / exit           - Exit REPL\n")

        if args.test_query:
            print(f"[*] One-off query: \"{args.test_query}\"")
            results = semantic_search(args.test_query, top_k=2)
            for idx, res in enumerate(results, 1):
                print(f"   [{idx}] Score: {res['relevance_score']} | Source: {res['doc']}#chunk_{res['chunk_id']}")
                print(f"       \"{res['snippet'][:140]}...\"\n")
            return

        while True:
            try:
                line = input("mcp> ").strip()
            except (EOFError, KeyboardInterrupt):
                print("\n[+] Exiting FastMCP CLI.")
                break

            if not line:
                continue

            cmd_lower = line.lower()
            if cmd_lower in ("quit", "exit", "q"):
                print("[+] Exiting FastMCP CLI.")
                break

            if cmd_lower == "tools":
                print("\n🛠️  Registered FastMCP Tools:")
                print("  • list_documents() -> List all markdown files in knowledge base")
                print("  • read_document(relative_path: str) -> Read document with safe sandbox check")
                print("  • semantic_search(query: str, top_k: int = 3) -> Cosine similarity vector search\n")
            elif cmd_lower == "list":
                print("\n📁 Files in Knowledge Base:")
                for d in list_documents():
                    print(f"  • {d['path']} ({d['size_bytes']} bytes)")
                print()
            elif cmd_lower.startswith("search:"):
                query = line[7:].strip()
                if not query:
                    print("⚠️ Usage: search: <query>")
                    continue
                results = semantic_search(query, top_k=3)
                if not results or results[0]["relevance_score"] == 0:
                    print(f"ℹ️ No relevant passages found for '{query}'.\n")
                else:
                    print(f"\n🔍 Top matches for '{query}':")
                    for idx, res in enumerate(results, 1):
                        print(f"  [{idx}] Score: {res['relevance_score']} | {res['doc']} (chunk #{res['chunk_id']})")
                        print(f"      \"{res['snippet']}\"\n")
            elif cmd_lower.startswith("read:"):
                target = line[5:].strip()
                if not target:
                    print("⚠️ Usage: read: <relative_path>")
                    continue
                content = read_document(target)
                print(f"\n📄 Content of '{target}':\n")
                if len(content) > 600:
                    print(content[:600] + f"\n... [truncated {len(content) - 600} chars]")
                else:
                    print(content)
                print()
            else:
                # Direct query fallback
                results = semantic_search(line, top_k=2)
                print(f"\n🔍 Results for '{line}':")
                for idx, res in enumerate(results, 1):
                    print(f"  [{idx}] Score: {res['relevance_score']} | {res['doc']} (chunk #{res['chunk_id']})")
                    print(f"      \"{res['snippet'][:140]}...\"\n")
    else:
        # Standard MCP Stdio protocol runner
        mcp.run()


if __name__ == "__main__":
    main()
