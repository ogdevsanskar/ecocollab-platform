@echo off
:: GitHub Push Helper Script
:: This script helps safely prepare and push code to GitHub

echo.
echo 🚀 GitHub Push Helper
echo =====================
echo.

:: Check if this is a git repository
if not exist ".git" (
    echo [INFO] Initializing Git repository...
    git init
    echo [SUCCESS] Git initialized
) else (
    echo [INFO] Git repository already exists
)

echo.

:: Check for sensitive files
echo [INFO] Checking for sensitive files...
if exist "backend\.env" (
    echo [WARNING] Found backend\.env file
    echo [INFO] This file is in .gitignore and won't be pushed
)

if exist ".env.local" (
    echo [WARNING] Found .env.local file  
    echo [INFO] This file is in .gitignore and won't be pushed
)

echo.

:: Show git status
echo [INFO] Current git status:
git status --short

echo.

:: Ask for repository URL
echo [INPUT] Enter the GitHub repository URL:
echo Example: https://github.com/username/repository-name.git
set /p REPO_URL="Repository URL: "

if "%REPO_URL%"=="" (
    echo [ERROR] Repository URL is required
    pause
    exit /b 1
)

echo.

:: Ask for commit message
echo [INPUT] Enter commit message (or press Enter for default):
set /p COMMIT_MSG="Commit message: "

if "%COMMIT_MSG%"=="" (
    set COMMIT_MSG=Add EcoCollab Climate Platform with AI Assistant - Complete implementation with OpenRouter integration, environmental monitoring, and blockchain features
)

echo.

:: Show what will be committed
echo [INFO] Files to be committed:
git add --dry-run .
echo.

:: Confirm before proceeding
echo [CONFIRM] Ready to commit and push with message:
echo "%COMMIT_MSG%"
echo.
echo To repository: %REPO_URL%
echo.
set /p CONFIRM="Continue? (y/N): "

if /i not "%CONFIRM%"=="y" (
    echo [CANCELLED] Push cancelled by user
    pause
    exit /b 0
)

echo.

:: Add all files
echo [INFO] Adding files...
git add .

:: Create commit
echo [INFO] Creating commit...
git commit -m "%COMMIT_MSG%"

if %errorlevel% neq 0 (
    echo [ERROR] Failed to create commit
    pause
    exit /b 1
)

:: Check if remote origin exists
git remote get-url origin >nul 2>&1
if %errorlevel% neq 0 (
    echo [INFO] Adding remote origin...
    git remote add origin "%REPO_URL%"
) else (
    echo [INFO] Updating remote origin...
    git remote set-url origin "%REPO_URL%"
)

:: Push to repository
echo [INFO] Pushing to GitHub...
git push -u origin main

if %errorlevel% neq 0 (
    echo [INFO] Trying to push to master branch...
    git push -u origin master
    
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to push to repository
        echo [INFO] You may need to:
        echo 1. Check your GitHub credentials
        echo 2. Ensure you have push access to the repository
        echo 3. Pull any existing changes first
        echo.
        echo Try running: git pull origin main --allow-unrelated-histories
        pause
        exit /b 1
    )
)

echo.
echo [SUCCESS] 🎉 Code successfully pushed to GitHub!
echo.
echo Repository: %REPO_URL%
echo.
echo [INFO] Next steps for the repository owner:
echo 1. Clone the repository
echo 2. Run setup-project.bat (Windows) or setup-project.sh (Linux/Mac)
echo 3. Follow QUICK-START.md for immediate usage
echo 4. Check README-USAGE.md for detailed documentation
echo.
echo The AI Assistant is ready to use with OpenRouter integration!
echo.
pause
