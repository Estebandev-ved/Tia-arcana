@echo off
REM ===========================================
REM Build Script para Backend - Producción
REM ===========================================
REM Este script compila el backend y genera el JAR

echo =========================================
echo   Tia Arcana - Backend Production Build
echo =========================================
echo.

REM Cambiar al directorio del backend
cd /d "%~dp0api-backend"

echo [1/3] Limpiando build anterior...
call mvn clean

if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Fallo al limpiar el proyecto
    pause
    exit /b 1
)

echo.
echo [2/3] Compilando y empaquetando...
call mvn package -DskipTests

if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Fallo al compilar el proyecto
    pause
    exit /b 1
)

echo.
echo [3/3] Build completado exitosamente!
echo.
echo JAR generado en: api-backend\target\api-backend-0.0.1-SNAPSHOT.jar
echo.
echo Para ejecutar en produccion:
echo java -Dspring.profiles.active=prod -jar target\api-backend-0.0.1-SNAPSHOT.jar
echo.
echo No olvides configurar las variables de entorno antes de ejecutar!
echo Ver ENV_VARIABLES.md para mas detalles.
echo.
pause
