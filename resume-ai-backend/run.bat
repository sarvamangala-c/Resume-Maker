@echo off
echo Starting Resume AI Backend...
echo Setting environment variables...

set SPRING_APPLICATION_JSON={"server":{"port":9000}}
set SPRING_DATA_MONGODB_URI=mongodb://localhost:27017/MERN_STACK_Resume
set SPRING_AI_OLLAMA_BASE_URL=http://localhost:11434
set JWT_SECRET=your_jwt_secret_key_here_make_it_long_and_secure
set JWT_EXPIRATION=86400000

echo Checking for Maven installation...
mvn --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Maven is not installed or not in PATH. Please install Maven first.
    echo You can download it from: https://maven.apache.org/download.cgi
    pause
    exit /b 1
)

echo Starting Spring Boot application...
mvn spring-boot:run -e

if %errorlevel% neq 0 (
    echo Application failed to start. Check the error messages above.
    pause
    exit /b 1
)
