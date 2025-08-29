@echo off
echo 🚀 Starting EcoCollab ML Server (Demo Mode)
echo ⚡ Server will be available at http://localhost:8080
echo 📖 API docs at http://localhost:8080/docs
echo.
cd /d "%~dp0"
python -m uvicorn main_demo:app --host 0.0.0.0 --port 8080
