"""Smoke test suite verifying all 6 starter projects run cleanly in offline/demo mode."""

import os
import py_compile
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def _clean_env() -> dict:
    """Return environment without external API keys so scripts exercise offline demo paths."""
    env = os.environ.copy()
    for key in ("OPENAI_API_KEY", "ANTHROPIC_API_KEY", "GEMINI_API_KEY", "TELEGRAM_BOT_TOKEN"):
        env.pop(key, None)
    return env


def test_project_01_content_factory_demo():
    script = ROOT / "projects" / "01-content-factory" / "content_factory.py"
    proc = subprocess.run(
        [sys.executable, str(script), "CI Smoke Test 2027", "--demo", "--tone", "technical"],
        capture_output=True,
        text=True,
        env=_clean_env(),
        check=False,
    )
    assert proc.returncode == 0, proc.stderr
    output_dir = script.parent / "output"
    assert len(list(output_dir.glob("*.md"))) >= 5


def test_project_02_telegram_bot_demo():
    script = ROOT / "projects" / "02-telegram-mcp" / "bot.py"
    proc = subprocess.run(
        [sys.executable, str(script), "--demo", "What is RAG?"],
        capture_output=True,
        text=True,
        env=_clean_env(),
        check=False,
    )
    assert proc.returncode == 0, proc.stderr


def test_project_03_micro_saas_compiles():
    script = ROOT / "projects" / "03-micro-saas" / "app" / "main.py"
    py_compile.compile(str(script), doraise=True)


def test_project_04_multi_agent_orchestrator_offline():
    script = ROOT / "projects" / "04-multi-agent-orchestrator" / "orchestrator.py"
    proc = subprocess.run(
        [sys.executable, str(script), "Build a CI smoke test pipeline"],
        capture_output=True,
        text=True,
        env=_clean_env(),
        check=False,
    )
    assert proc.returncode == 0, proc.stderr


def test_project_05_coding_agent_and_eval_runner():
    agent_script = ROOT / "projects" / "05-autonomous-agent-cli" / "agent.py"
    eval_script = ROOT / "projects" / "05-autonomous-agent-cli" / "eval_runner.py"

    proc_agent = subprocess.run(
        [sys.executable, str(agent_script), "--demo"],
        capture_output=True,
        text=True,
        env=_clean_env(),
        check=False,
    )
    assert proc_agent.returncode == 0, proc_agent.stderr

    proc_eval = subprocess.run(
        [sys.executable, str(eval_script)],
        capture_output=True,
        text=True,
        env=_clean_env(),
        check=False,
    )
    assert proc_eval.returncode == 0, proc_eval.stdout + proc_eval.stderr
    assert "100%" in proc_eval.stdout


def test_project_06_realtime_multimodal_agent_hitl():
    script = ROOT / "projects" / "06-realtime-multimodal-agent" / "agent_live.py"

    proc_blocked = subprocess.run(
        [sys.executable, str(script), "--demo"],
        capture_output=True,
        text=True,
        env=_clean_env(),
        check=False,
    )
    assert proc_blocked.returncode == 0, proc_blocked.stderr
    assert "Blocked `deploy_release`" in proc_blocked.stdout

    proc_approved = subprocess.run(
        [sys.executable, str(script), "--demo", "--auto-approve"],
        capture_output=True,
        text=True,
        env=_clean_env(),
        check=False,
    )
    assert proc_approved.returncode == 0, proc_approved.stderr
    assert "Staging hotfix" in proc_approved.stdout
