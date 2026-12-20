#!/usr/bin/env python3
"""PreToolUse safety hook for AI Roadmap 2027.

Blocks:
1. Accidental writes/edits to real `.env` files (`.env.example` is allowed).
2. Force pushes (`git push --force` / `-f`) to protected branches.
"""

import json
import os
import re
import sys


def respond(decision: str, reason: str = "") -> None:
    payload = {"decision": decision}
    if reason:
        payload["reason"] = reason
    sys.stdout.write(json.dumps(payload))


def main() -> int:
    try:
        data = json.load(sys.stdin)
    except Exception:
        respond("allow")
        return 0

    tool_call = data.get("toolCall", {})
    name = tool_call.get("name", "")
    args = tool_call.get("args", {}) or {}

    if name in ("write_file", "edit_file"):
        path = str(args.get("Path") or args.get("path") or "")
        basename = os.path.basename(path).lower()
        if basename in (".env", ".env.local", ".env.production"):
            respond(
                "deny",
                f"Blocked editing secret file '{basename}'. Edit '.env.example' instead.",
            )
            return 0

    if name == "run_command":
        cmd = str(args.get("CommandLine") or args.get("command") or "")
        if re.search(r"\bgit\s+push\b.*(--force\b|-f\b)", cmd, re.IGNORECASE):
            respond(
                "ask",
                "Force-pushing git history requires explicit user confirmation.",
            )
            return 0

    respond("allow")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
