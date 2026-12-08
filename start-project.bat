@echo off
cd /d "%~dp0"
echo Starting Project-041 containers...
docker compose up -d --build
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Docker Compose failed. Make sure Docker Desktop is running!
    pause
    exit /b 1
)
echo.
echo Waiting for services to initialize...
timeout /t 5 /nobreak >nul
echo Opening http://localhost in your browser...
start http://localhost
