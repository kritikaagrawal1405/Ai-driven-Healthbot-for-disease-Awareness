@echo off
echo 🚀 Starting AI HealthBot React Frontend...
cd /d "C:\Users\Kritika\Downloads\ai-healthbot-starter-repo 2 (voice and maps) (2)\frontend"

echo 📁 Current directory: %CD%
echo 🔧 Installing/updating dependencies...
npm install

echo 🌐 Starting React development server...
echo Frontend will be available at: http://localhost:3000
echo Backend API is running at: http://127.0.0.1:8000
echo.
npm start

pause