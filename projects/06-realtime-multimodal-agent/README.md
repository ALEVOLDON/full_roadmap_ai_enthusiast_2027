# 🎙️ Project #6 (Bonus): Realtime Multimodal Voice & Vision Agent

Bonus capstone project for **AI Roadmap 2027**: a multimodal agent supporting real-time voice/vision pipelines, structured tool calling, and **Human-in-the-Loop (HITL)** approval gates for sensitive actions.

## ✨ Features
- **Multimodal Pipeline**: Processes text, image/frame inspection, and voice turn transcripts in one unified session loop.
- **Human-in-the-Loop (HITL) Security Gate**: Distinguishes safe read-only tools (`inspect_dashboard`, `check_metrics`) from high-impact actions (`deploy_release`, `send_invoice`), requiring explicit approval before execution.
- **Dual Execution Mode**:
  - `--demo`: Zero-dependency walkthrough simulating a live multimodal voice + screen-inspection session with HITL confirmation and latency/cost telemetry.
  - Live mode: Calls Google Gemini (`gemini-3.6-flash` via REST / `GEMINI_API_KEY`) for real multimodal reasoning.

## 🚀 Quick Start
```bash
cd projects/06-realtime-multimodal-agent
pip install -r requirements.txt

# Offline zero-dependency demo
python agent_live.py --demo

# Live Gemini API mode (requires GEMINI_API_KEY in .env)
python agent_live.py --prompt "Analyze this deployment checklist and flag risks"
```
