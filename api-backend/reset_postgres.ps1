# Script para resetear la contraseña de PostgreSQL
# EJECUTAR COMO ADMINISTRADOR: Click derecho -> "Ejecutar como administrador"

Write-Host "=== RESET DE CONTRASENA POSTGRESQL ===" -ForegroundColor Cyan
Write-Host ""

# Paso 1: Detener PostgreSQL
Write-Host "Paso 1: Deteniendo PostgreSQL..." -ForegroundColor Yellow
Stop-Service "postgresql-x64-18" -Force
Start-Sleep -Seconds 3

# Paso 2: Iniciar PostgreSQL
Write-Host "Paso 2: Iniciando PostgreSQL..." -ForegroundColor Yellow
Start-Service "postgresql-x64-18"
Start-Sleep -Seconds 3

# Paso 3: Cambiar la contraseña (ahora NO requiere contraseña gracias a la config "trust")
Write-Host "Paso 3: Cambiando contrasena a 'postgres'..." -ForegroundColor Yellow
$env:PGPASSWORD = ""
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -c "ALTER USER postgres WITH PASSWORD 'postgres';"

if ($LASTEXITCODE -eq 0) {
    Write-Host "[OK] Contrasena cambiada exitosamente a 'postgres'" -ForegroundColor Green
}
else {
    Write-Host "[ERROR] Error al cambiar la contrasena" -ForegroundColor Red
    exit 1
}

# Paso 4: Crear base de datos latiarcana
Write-Host "Paso 4: Creando base de datos 'latiarcana'..." -ForegroundColor Yellow
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -c "CREATE DATABASE latiarcana;"

if ($LASTEXITCODE -eq 0) {
    Write-Host "[OK] Base de datos 'latiarcana' creada" -ForegroundColor Green
}
else {
    Write-Host "[AVISO] La base de datos ya existe o hubo un error (puede ser normal)" -ForegroundColor Yellow
}

# Paso 5: Restaurar configuración de seguridad
Write-Host "Paso 5: Restaurando configuracion de seguridad..." -ForegroundColor Yellow
Copy-Item "C:\Program Files\PostgreSQL\18\data\pg_hba.conf.backup" "C:\Program Files\PostgreSQL\18\data\pg_hba.conf" -Force

# Paso 6: Reiniciar PostgreSQL con la configuración segura
Write-Host "Paso 6: Reiniciando PostgreSQL..." -ForegroundColor Yellow
Restart-Service "postgresql-x64-18" -Force
Start-Sleep -Seconds 3

Write-Host ""
Write-Host "=== COMPLETADO ===" -ForegroundColor Green
Write-Host "Contrasena de PostgreSQL: postgres" -ForegroundColor Cyan
Write-Host "Base de datos: latiarcana" -ForegroundColor Cyan
Write-Host ""
Write-Host "Ahora puedes ejecutar el backend de Spring Boot" -ForegroundColor Green
Write-Host ""
pause
