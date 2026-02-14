$response = Invoke-RestMethod -Uri "http://localhost:8080/api/auth/login" -Method Post -ContentType "application/json" -Body '{
  "email": "admin@latiarcana.com",
  "password": "Admin123!"
}'

Write-Host "=== Login Response ===" -ForegroundColor Cyan
Write-Host "Access Token (primeros 50 chars): $($response.accessToken.Substring(0, 50))..."
Write-Host ""

# Decodificar JWT
$tokenParts = $response.accessToken.Split('.')
$payloadBase64 = $tokenParts[1]

# Agregar padding si es necesario
$padding = 4 - ($payloadBase64.Length % 4)
if ($padding -ne 4) {
    $payloadBase64 += "=" * $padding
}

$payloadJson = [System.Text.Encoding]::UTF8.GetString([System.Convert]::FromBase64String($payloadBase64))
$payload = $payloadJson | ConvertFrom-Json

Write-Host "=== JWT Payload ===" -ForegroundColor Green
Write-Host "Email (sub): $($payload.sub)"
Write-Host "Role: $($payload.role)"
Write-Host "Issued At: $($payload.iat)"
Write-Host "Expires At: $($payload.exp)"
Write-Host ""
Write-Host "=== Full Payload JSON ===" -ForegroundColor Yellow
Write-Host $payloadJson
