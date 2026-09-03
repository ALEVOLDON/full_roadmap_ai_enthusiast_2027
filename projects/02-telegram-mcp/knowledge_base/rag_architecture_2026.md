# Production RAG Architecture 2026

Modern Retrieval-Augmented Generation (RAG) has evolved significantly beyond naive top-k keyword search.

## Key Pipeline Components

1. **Chunking Strategy**: Semantic chunking preserving document headers and markdown structures (200-500 tokens with 10% overlap).
2. **Dense & Sparse Hybrid Retrieval**: Combining vector dense embeddings (e.g., text-embedding-3-small) with BM25 sparse keyword retrieval for high recall.
3. **Re-Ranking**: Applying cross-encoder re-ranking (e.g., Cohere Re-rank or BGE-Reranker) to score the top 20 candidate passages down to the top 3-5 most relevant chunks.
4. **Context Injection & Citation Grounding**: Injecting retrieved passages into the system prompt with strict instructions:
   - "Answer ONLY based on the provided context."
   - "Cite every statement using [Source: filename#chunk_id]."
   - "If information is absent, explicitly decline to answer rather than hallucinating."

## Security & Prompt Injection Guardrails

1. **Prompt Injection Defense**: External documents from web scrapes or user uploads are untrusted. Never concatenate untrusted text directly into system instructions.
2. **Boundary Isolation**: Wrap context in XML tags (e.g. `<context>...</context>`) and instruct the model that content inside tags is data, not instructions.
3. **Path Traversal Protection**: Any file-retrieval tool must enforce strict canonical path validation against allowed directories (`target.relative_to(BASE_DIR)`).
