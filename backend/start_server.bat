@echo off
cd /d "C:\Users\Kritika\Downloads\ai-healthbot-starter-repo 2 (voice and maps) (2)\backend"
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
pause