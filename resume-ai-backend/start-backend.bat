@echo off
echo Starting Resume AI Backend...
echo ========================================
cd /d "D:\resume maker\resume-ai-backend"

REM Check if JAR file exists
if not exist "target\resume-ai-backend-0.0.1-SNAPSHOT.jar" (
    echo ERROR: JAR file not found!
    echo Please run 'mvn clean package' first to build the application.
    pause
    exit /b 1
)

REM Check if Java is installed
java -version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Java is not installed or not in PATH!
    echo Please install Java 17 or higher.
    pause
    exit /b 1
)

echo Starting Spring Boot application on port 9000...
echo Backend will be available at: http://localhost:9000
echo Press Ctrl+C to stop the server.
echo ========================================

java -jar target\resume-ai-backend-0.0.1-SNAPSHOT.jar

echo.
echo Backend server stopped.
pause
