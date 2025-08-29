@echo off
:: EcoCollab Setup Script for Windows
:: This script sets up the EcoCollab project with all dependencies and configuration

echo.
echo 🌍 EcoCollab Setup Script
echo ==========================
echo.

:: Check if Node.js is installed
echo [INFO] Checking prerequisites...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed. Please install Node.js 18+ from https://nodejs.org
    pause
    exit /b 1
) else (
    echo [SUCCESS] Node.js is installed
    node --version
)

:: Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] npm is not installed. Please install npm
    pause
    exit /b 1
) else (
    echo [SUCCESS] npm is installed
    npm --version
)

echo.

:: Setup environment files
echo [INFO] Setting up environment files...

:: Backend environment
if not exist "backend\.env" (
    if exist "backend\.env.example" (
        copy "backend\.env.example" "backend\.env" >nul
        echo [SUCCESS] Created backend\.env from example
    ) else (
        echo [WARNING] backend\.env.example not found
    )
) else (
    echo [SUCCESS] backend\.env already exists
)

:: Frontend environment  
if not exist ".env.local" (
    if exist "frontend\.env.local.example" (
        copy "frontend\.env.local.example" ".env.local" >nul
        echo [SUCCESS] Created .env.local from example
    ) else (
        echo [WARNING] frontend\.env.local.example not found
    )
) else (
    echo [SUCCESS] .env.local already exists
)

echo.

:: Install dependencies
echo [INFO] Installing dependencies...
echo [INFO] Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install backend dependencies
    pause
    exit /b 1
) else (
    echo [SUCCESS] Backend dependencies installed
)
cd ..

echo [INFO] Installing frontend/root dependencies...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install frontend dependencies
    pause
    exit /b 1
) else (
    echo [SUCCESS] Frontend dependencies installed
)

echo.

:: Test AI Assistant
echo [INFO] Testing AI Assistant...
if exist "test-ai-assistant.js" (
    node test-ai-assistant.js
    if %errorlevel% neq 0 (
        echo [WARNING] AI Assistant test had issues (check output above)
    ) else (
        echo [SUCCESS] AI Assistant test completed
    )
) else (
    echo [WARNING] AI test script not found
)

echo.

:: Create startup scripts
echo [INFO] Creating startup scripts...

:: Create start-backend.bat
echo @echo off > start-backend.bat
echo echo 🚀 Starting EcoCollab Backend... >> start-backend.bat
echo cd backend >> start-backend.bat
echo npm run dev >> start-backend.bat
echo pause >> start-backend.bat

:: Create start-frontend.bat
echo @echo off > start-frontend.bat
echo echo 🌐 Starting EcoCollab Frontend... >> start-frontend.bat
echo npm run dev >> start-frontend.bat
echo pause >> start-frontend.bat

:: Create start-all.bat
echo @echo off > start-all.bat
echo echo 🌍 Starting EcoCollab (Frontend + Backend)... >> start-all.bat
echo echo Opening two command windows... >> start-all.bat
echo start "EcoCollab Backend" cmd /k "cd /d %~dp0 && start-backend.bat" >> start-all.bat
echo start "EcoCollab Frontend" cmd /k "cd /d %~dp0 && start-frontend.bat" >> start-all.bat
echo echo. >> start-all.bat
echo echo Both services are starting in separate windows... >> start-all.bat
echo echo Backend: http://localhost:10000 >> start-all.bat
echo echo Frontend: http://localhost:3000 >> start-all.bat
echo pause >> start-all.bat

echo [SUCCESS] Created startup scripts: start-backend.bat, start-frontend.bat, start-all.bat

echo.

:: Success message
echo [SUCCESS] 🎉 EcoCollab setup completed successfully!
echo.
echo 📚 Next steps:
echo   1. Review the README-USAGE.md file for detailed instructions
echo   2. Start the application:
echo      • Easy way: Double-click start-all.bat
echo      • Manual way:
echo        - Run start-backend.bat (Backend server)
echo        - Run start-frontend.bat (Frontend server)
echo   3. Open http://localhost:3000 in your browser
echo.
echo 🤖 The AI Assistant is configured and ready to use!
echo 🌍 Look for the floating AI button in the bottom-right corner
echo.
echo [SUCCESS] Happy climate coding! 🌱
echo.
pause
