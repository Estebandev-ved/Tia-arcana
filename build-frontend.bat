@echo off
REM ===========================================
REM Build Script para Frontend - Producción
REM ===========================================
REM Este script compila el frontend Next.js

echo =========================================
echo  Tia Arcana - Frontend Production Build
echo =========================================
echo.

REM Cambiar al directorio del frontend
cd /d "%~dp0templo-digital-frontend"

echo [1/4] Verificando variables de entorno...
if not exist ".env.production" (
    echo WARNING: .env.production no existe!
    echo Creando desde .env.example...
    copy .env.example .env.production
    echo.
    echo IMPORTANTE: Edita .env.production con la URL correcta del backend!
    echo.
    pause
)

echo.
echo [2/4] Instalando dependencias...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Fallo al instalar dependencias
    pause
    exit /b 1
)

echo.
echo [3/4] Compilando para producción...
call npm run build

if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Fallo al compilar el proyecto
    pause
    exit /b 1
)

echo.
echo [4/4] Build completado exitosamente!
echo.
echo Build generado en: templo-digital-frontend\.next
echo.
echo Para ejecutar en producción:
echo npm start
echo.
echo O para deployment en Vercel:
echo vercel --prod
echo.
pause
