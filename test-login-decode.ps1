# Script para hacer login y decodificar el JWT
try {
    # Hacer login
    $loginBody = @{
        email    = "admin@latiarcana.com"
        password = "Admin123!"
    } | ConvertTo-Json

    Write-Host "=== HACIENDO LOGIN ===" -ForegroundColor Cyan
    $response = Invoke-RestMethod -Uri "http://localhost:8080/api/auth/login" -Method Post -ContentType "application/json" -Body $loginBody -ErrorAction Stop
    
    Write-Host "`n=== RESPONSE ===" -ForegroundColor Green
    Write-Host "AccessToken existe: $($null -ne $response.accessToken)"
    Write-Host "RefreshToken existe: $($null -ne $response.refreshToken)"
    Write-Host "ExpiresIn: $($response.expiresIn)"
    
    if ($response.accessToken) {
        Write-Host "`n=== DECODIFICANDO JWT ===" -ForegroundColor Yellow
        
        # Split token
        $tokenParts = $response.accessToken.Split('.')
        Write-Host "Token tiene $($tokenParts.Length) partes (debería ser 3)"
        
        if ($tokenParts.Length -eq 3) {
            # Decodificar payload (parte 2)
            $payloadBase64 = $tokenParts[1]
            
            # Agregar padding si es necesario
            $padding = 4 - ($payloadBase64.Length % 4)
            if ($padding -ne 4) {
                $payloadBase64 += "=" * $padding
            }
            
            try {
                $payloadJson = [System.Text.Encoding]::UTF8.GetString([System.Convert]::FromBase64String($payloadBase64))
                $payload = $payloadJson | ConvertFrom-Json
                
                Write-Host "`n=== PAYLOAD DECODIFICADO ===" -ForegroundColor Magenta
                Write-Host "Email (sub): $($payload.sub)"
                Write-Host "Role: $($payload.role)"
                Write-Host "Issued At (iat): $($payload.iat)"
                Write-Host "Expires At (exp): $($payload.exp)"
                
                Write-Host "`n=== PAYLOAD JSON COMPLETO ===" -ForegroundColor White
                Write-Host $payloadJson
                
                if ($payload.role -eq "ADMIN") {
                    Write-Host "`n✅ EL ROLE ESTÁ CORRECTO EN EL TOKEN!" -ForegroundColor Green
                }
                else {
                    Write-Host "`n❌ PROBLEMA: El role no es ADMIN o no existe" -ForegroundColor Red
                    Write-Host "Valor actual del role: '$($payload.role)'" -ForegroundColor Red
                }
            }
            catch {
                Write-Host "`n❌ ERROR DECODIFICANDO PAYLOAD:" -ForegroundColor Red
                Write-Host $_.Exception.Message
            }
        }
        else {
            Write-Host "`n❌ ERROR: Token no tiene formato válido (no tiene 3 partes)" -ForegroundColor Red
        }
        
        Write-Host "`n=== TOKEN COMPLETO (primeros 100 chars) ===" -ForegroundColor Gray
        Write-Host $response.accessToken.Substring(0, [Math]::Min(100, $response.accessToken.Length))
    }
    else {
        Write-Host "`n❌ NO SE RECIBIÓ ACCESS TOKEN" -ForegroundColor Red
    }
    
}
catch {
    Write-Host "`n❌ ERROR EN LOGIN:" -ForegroundColor Red
    Write-Host $_.Exception.Message
}
