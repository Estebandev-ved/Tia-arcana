@echo off
echo ========================================
echo   DIAGNOSTICO LA TIA ARCANA
echo ========================================
echo.

echo Verificando puertos...
echo.
echo Puerto 8080 (Backend):
netstat -ano | findstr ":8080"
echo.
echo Puerto 3000 (Frontend):
netstat -ano | findstr ":3000"
echo.
echo Puerto 5432 (PostgreSQL):
netstat -ano | findstr ":5432"
echo.
echo ========================================
echo.

echo Probando Backend API (localhost:8080/api/services):
curl -s http://localhost:8080/api/services
echo.
echo.

echo Probando Frontend (localhost:3000):
curl -I -s http://localhost:3000
echo.

pause
