@echo off
echo Starting Resume Frontend...
echo ========================================
cd /d "D:\resume maker\resume_frontend"

REM Check if package.json exists
if not exist "package.json" (
    echo ERROR: package.json not found!
    echo Please make sure you're in the correct directory.
    pause
    exit /b 1
)

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo ERROR: Failed to install dependencies!
        pause
        exit /b 1
    )
)

echo Starting Vite development server on port 5173...
echo Frontend will be available at: http://localhost:5173
echo Press Ctrl+C to stop the server.
echo ========================================

call npm run dev

echo.
echo Frontend server stopped.
pause
