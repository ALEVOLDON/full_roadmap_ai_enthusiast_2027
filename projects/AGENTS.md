# Starter Projects Rules (`projects/`)

Applies to all Python starter templates under `projects/01..06/`.

## Dual-Mode Contract

- Every project must run cleanly with zero external API keys (`--demo` or automatic offline fallback when keys are absent).
- Live API mode must read keys and model overrides from `.env` via `python-dotenv`, with `.env.example` kept in sync.
- Keep `requirements.txt` lean — only list packages actually imported by the project's code.

## Security & Compatibility

- **Path Sandboxing:** Any file tool must resolve paths relative to a dedicated workspace/knowledge directory and block `..` traversal via `Path.relative_to()`.
- **Shell Execution:** Any agent shell tool must enforce a command allowlist and block command chaining (`&&`, `||`, `;`, `|`, `` ` ``, `$(`).
- **MCP SDK Compatibility:** Support MCP Python SDK v2 (`from mcp.server.mcpserver import MCPServer`) with a v1 fallback (`from mcp.server.fastmcp import FastMCP`).
- **Webhooks & CORS:** Never credit demo users on arbitrary customer webhooks; keep CORS origins configurable via `CORS_ORIGINS`.

## Verification

Run `pytest -v tests/test_projects_smoke.py` after any Python change.
