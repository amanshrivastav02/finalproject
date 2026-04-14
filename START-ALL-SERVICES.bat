@echo off
REM Project Startup Script - Runs all services
REM Backend + 3 Frontend Apps

setlocal enabledelayedexpansion

cd /d "%~dp0"

echo.
echo ========================================
echo   CARECONNECT PROJECT LAUNCHER
echo ========================================
echo.
echo 📊 Database: MongoDB Atlas (Vikash Connection)
echo 🗄️  MongoDB URI: mongodb+srv://mediconnect:...
echo.
echo Starting services:
echo   1️⃣  Backend API (Port 3001)
echo   2️⃣  Patient App (Port 5173)
echo   3️⃣  Doctor Portal (Port 5174)
echo   4️⃣  Admin Panel (Port 5175)
echo.

echo ⏳ Starting Backend...
cd CareConnect-backend
start "Backend - Port 3001" cmd /k "npm start"
cd ..

timeout /t 3

echo ⏳ Starting Patient App...
cd CareConnect-User-main
start "Patient App - Port 5173" cmd /k "npm run dev"
cd ..

timeout /t 2

echo ⏳ Starting Doctor Portal...
cd CareConnectDoctors-main
start "Doctor Portal - Port 5174" cmd /k "npm run dev"
cd ..

timeout /t 2

echo ⏳ Starting Admin Panel...
cd CareConnect-Admin
start "Admin Panel - Port 5175" cmd /k "npm run dev"
cd ..

timeout /t 2

echo.
echo ✅ All services started!
echo.
echo 🌐 Access URLs:
echo   Patient:  http://localhost:5173
echo   Doctor:   http://localhost:5174
echo   Admin:    http://localhost:5175
echo   Backend:  http://localhost:3001/api
echo.
echo 📝 Test Credentials:
echo   Admin:   admin@careconnect.com / admin@123456
echo   Doctor:  rajesh.kumar@careconnect.com / doctor123
echo   Patient: vikash.user@careconnect.com / user123
echo.
echo 💾 Database: MongoDB Atlas (Vikash - mediconnect)
echo.
pause
