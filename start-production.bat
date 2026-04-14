@echo off
REM ====== CARECONNECT PRODUCTION STARTUP SCRIPT ======
REM This script starts all services in production mode

echo.
echo ====================================
echo    CARECONNECT PRODUCTION MODE    
echo ====================================
echo.

REM Colors for terminal
cls

echo [1/4] Starting Backend Server (Port 3001)...
echo.
cd CareConnect-backend
start cmd /k "npm run prod"
timeout /t 3 /nobreak
cd ..

echo.
echo [2/4] Starting User App (Port 5173)...
echo.
cd CareConnect-User-main
start cmd /k "npm run build && npm run preview"
timeout /t 3 /nobreak
cd ..

echo.
echo [3/4] Starting Doctor Portal (Port 5174)...
echo.
cd CareConnectDoctors-main
start cmd /k "npm run build && npm run preview"
timeout /t 3 /nobreak
cd ..

echo.
echo [4/4] Starting Admin Panel (Port 5175)...
echo.
cd CareConnect-Admin
start cmd /k "npm run build && npm run preview"
cd ..

echo.
echo ====================================
echo    ALL SERVICES STARTED!
echo ====================================
echo.
echo Backend:       http://localhost:3001
echo User App:      http://localhost:4173
echo Doctor Portal: http://localhost:4174
echo Admin Panel:   http://localhost:4175
echo.
echo Press any key to continue...
pause
