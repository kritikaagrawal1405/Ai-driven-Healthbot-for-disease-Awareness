@echo off
title AI HealthBot - Complete Stack Launcher
echo.
echo ========================================
echo 🏥 AI HealthBot - Complete Stack Setup
echo ========================================
echo.

set PROJECT_ROOT=C:\Users\Kritika\Downloads\ai-healthbot-starter-repo 2 (voice and maps) (2)

echo 📁 Project Directory: %PROJECT_ROOT%
echo.

echo ==============================
echo 🔧 Step 1: Starting Backend API
echo ==============================
echo.
echo Starting FastAPI server with ResNet50 model...
start "AI HealthBot Backend" cmd /k "cd /d \"%PROJECT_ROOT%\backend\" && python start_server.py"

echo ✅ Backend started in new window
echo    Backend API: http://127.0.0.1:8000
echo    API Docs: http://127.0.0.1:8000/docs
echo.

echo Waiting 5 seconds for backend to initialize...
timeout /t 5 /nobreak > nul

echo ===================================
echo 🌐 Step 2: Starting React Frontend
echo ===================================
echo.
echo Installing dependencies and starting React app...
start "AI HealthBot Frontend" cmd /k "cd /d \"%PROJECT_ROOT%\frontend\" && npm install && npm start"

echo ✅ Frontend started in new window
echo    Frontend App: http://localhost:3000
echo.

echo ========================================
echo 🎉 AI HealthBot Full Stack is Starting!
echo ========================================
echo.
echo Your applications are starting in separate windows:
echo.
echo 🔹 Backend API (FastAPI + ResNet50):
echo   → http://127.0.0.1:8000
echo   → http://127.0.0.1:8000/docs (API Documentation)
echo.
echo 🔹 Frontend App (React):
echo   → http://localhost:3000
echo.
echo 📋 Features Available:
echo   ✅ Medical Image Analysis (Local ResNet50 Model)
echo   ✅ Pneumonia Detection from X-rays
echo   ✅ Health Chatbot
echo   ✅ Medical Information Database
echo   ✅ Health Tools and Calculators
echo.
echo ⚠️ Important Notes:
echo   • Keep both terminal windows open
echo   • Backend must be running for frontend to work
echo   • Upload X-ray images with analysis_type='xray' for ResNet50
echo.
echo Press any key to close this launcher window...
pause > nul