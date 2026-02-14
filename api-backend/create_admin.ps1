# Script para crear usuario admin en PostgreSQL
# Ejecutar: .\create_admin.ps1

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Creando Usuario ADMIN" -ForegroundColor Magenta
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Buscar psql.exe
$psqlPaths = @(
    "C:\Program Files\PostgreSQL\15\bin\psql.exe",
    "C:\Program Files\PostgreSQL\14\bin\psql.exe",
    "C:\Program Files\PostgreSQL\16\bin\psql.exe",
    "C:\PostgreSQL\15\bin\psql.exe"
)

$psql = $null
foreach ($path in $psqlPaths) {
    if (Test-Path $path) {
        $psql = $path
        break
    }
}

if (-not $psql) {
    Write-Host "ERROR: No se encontró psql.exe" -ForegroundColor Red
    Write-Host "Busca manualmente donde está instalado PostgreSQL" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "ALTERNATIVA: Ejecuta estos comandos manualmente en pgAdmin o DBeaver:" -ForegroundColor Yellow
    Write-Host ""
    Get-Content "create_admin_user.sql"
    Write-Host ""
    pause
    exit 1
}

Write-Host "Usando: $psql" -ForegroundColor Green
Write-Host ""

# Ejecutar el script SQL
Write-Host "Ejecutando script SQL..." -ForegroundColor Yellow
& $psql -U postgres -d latiarcana -f "create_admin_user.sql"

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "  ¡Usuario ADMIN creado exitosamente!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Credenciales:" -ForegroundColor Cyan
    Write-Host "  Email:    admin@latiarcana.com" -ForegroundColor White
    Write-Host "  Password: Admin123!" -ForegroundColor White
    Write-Host ""
    Write-Host "Login en: http://localhost:3000/login" -ForegroundColor Cyan
}
else {
    Write-Host ""
    Write-Host "ERROR: Falló la creación del usuario" -ForegroundColor Red
    Write-Host "Revisa los errores arriba" -ForegroundColor Yellow
}

Write-Host ""
pause
