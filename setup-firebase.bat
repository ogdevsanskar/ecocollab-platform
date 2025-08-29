@echo off
echo ===============================================
echo   EcoCollab Firebase Setup Script
echo ===============================================
echo.

echo Step 1: Checking Firebase CLI installation...
firebase --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Firebase CLI not found. Installing...
    npm install -g firebase-tools
) else (
    echo Firebase CLI is already installed.
)

echo.
echo Step 2: Logging into Firebase...
firebase login

echo.
echo Step 3: Listing your Firebase projects...
firebase projects:list

echo.
echo Step 4: Select your Firebase project...
set /p PROJECT_ID=Enter your Firebase Project ID: 
firebase use %PROJECT_ID%

echo.
echo Step 5: Deploying Firestore rules...
firebase deploy --only firestore:rules

echo.
echo Step 6: Deploying Firestore indexes...
firebase deploy --only firestore:indexes

echo.
echo ===============================================
echo   Setup Complete!
echo ===============================================
echo.
echo Next steps:
echo 1. Update your .env.local file with Firebase config
echo 2. Run: npm run db:seed (to add sample data)
echo 3. Run: npm run dev (to start development server)
echo.
echo Happy coding! 🚀
pause
