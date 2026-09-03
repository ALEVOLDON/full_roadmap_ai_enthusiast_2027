# Model Context Protocol (MCP) Specification

The Model Context Protocol (MCP) is an open standard created by Anthropic in late 2024 and expanded throughout 2025-2026.
It standardizes how AI applications connect to external data sources, local files, tools, and developer environments.

## Core Concepts

1. **Hosts**: Applications like Claude Desktop, Cursor, or AI Agents that initiate connections and coordinate work.
2. **Clients**: Connectors that maintain 1:1 connections with MCP servers.
3. **Servers**: Lightweight services that expose data through three core capabilities:
   - **Tools**: Executable functions that the model can invoke (e.g., query database, execute shell, make API calls).
   - **Resources**: Structured file-like data that models can read (e.g., docs://guides/spec).
   - **Prompts**: Pre-configured prompt templates that help users accomplish specific workflows.

## Transports

MCP supports two primary transport mechanisms:
- **Stdio Transport**: Communicates over standard input/output streams. Ideal for local tools and desktop clients.
- **Server-Sent Events (SSE) / HTTP**: Enables remote network connections for cloud-hosted MCP servers.
