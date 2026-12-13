@echo off
setlocal
title SankatSetu AI Launcher
cd /d "%~dp0"

echo ========================================================
echo   SankatSetu AI (Multimodal Crisis Triage Bridge)
echo   Starting local web server on http://localhost:8080 ...
echo ========================================================
echo.

where python >nul 2>nul
if %errorlevel%==0 (
    echo [OK] Python detected. Launching server and opening browser...
    start "" "http://localhost:8080"
    python -m http.server 8080
    goto :end
)

where py >nul 2>nul
if %errorlevel%==0 (
    echo [OK] Python Launcher detected. Launching server and opening browser...
    start "" "http://localhost:8080"
    py -m http.server 8080
    goto :end
)

where npx >nul 2>nul
if %errorlevel%==0 (
    echo [OK] Node.js npx detected. Launching server and opening browser...
    start "" "http://localhost:8080"
    npx --yes http-server -p 8080 -c-1
    goto :end
)

echo [INFO] No local HTTP server found. Opening index.html directly in your browser...
start "" "%~dp0index.html"

:end
pause
