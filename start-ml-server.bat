@echo off
REM ML Server Startup Script for EcoCollab (Windows)

echo 🚀 Starting EcoCollab ML Server...
echo =================================

REM Change to ml-server directory
cd /d "%~dp0ml-server"

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed. Please install Python 3.8+ to continue.
    pause
    exit /b 1
)

REM Check if virtual environment exists
if not exist "venv" (
    echo 📦 Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
echo 🔧 Activating virtual environment...
call venv\Scripts\activate.bat

REM Install requirements
echo 📥 Installing Python dependencies...
python -m pip install --upgrade pip
pip install -r requirements.txt

REM Check if model file exists
if not exist "..\climate_emergency_model_complete.pkl" (
    echo ⚠️  Warning: Model file 'climate_emergency_model_complete.pkl' not found in parent directory.
    echo    The server will start but predictions may not work until the model is available.
)

REM Set environment variables
set MODEL_PATH=..\climate_emergency_model_complete.pkl
set PYTHONPATH=%cd%

echo 🎯 Starting FastAPI server on http://localhost:8080
echo    - Health check: http://localhost:8080/health
echo    - API docs: http://localhost:8080/docs
echo    - Prediction endpoint: http://localhost:8080/predict
echo.
echo Press Ctrl+C to stop the server
echo =================================

REM Start the server
python main.py

pause
