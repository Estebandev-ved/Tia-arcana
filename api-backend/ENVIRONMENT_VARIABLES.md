# Variables de Entorno - La Tía Arcana Backend

Esta aplicación utiliza variables de entorno para manejar configuración sensible y específica del entorno.

## Configuración para Desarrollo Local

1. **Copia el archivo de ejemplo:**
   ```bash
   cp .env.example .env
   ```

2. **Edita `.env` con tus valores locales:**
   ```bash
   # Editar con tu editor preferido
   code .env  # VS Code
   # o
   notepad .env  # Windows
   ```

3. **Valores por defecto:** Si no configuras un `.env`, la aplicación usará valores por defecto definidos en `application.properties` (adecuados para desarrollo local).

## Variables Requeridas

### Base de Datos (PostgreSQL)
```
DB_HOST=localhost              # Host de PostgreSQL
DB_PORT=5432                   # Puerto de PostgreSQL
DB_NAME=latiarcana            # Nombre de la base de datos
DB_USERNAME=postgres           # Usuario de PostgreSQL
DB_PASSWORD=tu_password        # Contraseña de PostgreSQL
```

### JWT (Autenticación)
```
JWT_SECRET=<secreto_seguro>    # Secreto para firmar tokens JWT (min 256 bits)
JWT_EXPIRATION=7200000         # Tiempo de expiración en ms (2 horas por defecto)
```

**Generar secreto JWT seguro:**
```bash
# Opción 1: Node.js
node -e "console.log(require('crypto').randomBytes(64).toString('base64'))"

# Opción 2: PowerShell
[Convert]::ToBase64String((1..64|%{Get-Random -Max 256}))

# Opción 3: Online
# Visita: https://generate-secret.vercel.app/64
```

### CORS (Orígenes Permitidos)
```
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173

# Para producción, usa tu dominio real:
# CORS_ALLOWED_ORIGINS=https://tudominio.com,https://www.tudominio.com
```

### Email (SMTP)
```
SMTP_HOST=smtp.gmail.com       # Servidor SMTP
SMTP_PORT=587                  # Puerto SMTP (587 para TLS)
SMTP_USERNAME=tu_email@gmail.com
SMTP_PASSWORD=tu_app_password  # Para Gmail, usa App Password
SMTP_FROM=noreply@latiarcana.com  # Email "From" en los correos
```

**Configurar Gmail App Password:**
1. Ir a https://myaccount.google.com/security
2. Habilitar verificación en 2 pasos
3. Ir a "App passwords" y crear una nueva
4. Usar la contraseña generada en `SMTP_PASSWORD`

### Almacenamiento de Archivos
```
STORAGE_LOCATION=uploads       # Directorio local (desarrollo)

# Para producción con AWS S3 (opcional):
AWS_ACCESS_KEY_ID=<tu_access_key>
AWS_SECRET_ACCESS_KEY=<tu_secret_key>
AWS_REGION=us-east-1
AWS_S3_BUCKET=latiarcana-assets
```

### Pasarela de Pago (efiPay)
```
EFIPAY_CLIENT_ID=<tu_client_id>
EFIPAY_CLIENT_SECRET=<tu_client_secret>
EFIPAY_SANDBOX=true            # true para desarrollo, false para producción
EFIPAY_WEBHOOK_SECRET=<tu_webhook_secret>
```

### Servidor
```
SERVER_PORT=8080               # Puerto del servidor
SPRING_PROFILES_ACTIVE=dev     # Perfil activo: dev, prod
```

### Logging (Opcional)
```
LOG_LEVEL=INFO                 # Nivel de logging: DEBUG, INFO, WARN, ERROR
LOG_FILE_PATH=logs/application.log  # Ruta de archivos de log
```

## Perfiles de Spring

### Perfil `dev` (Desarrollo)
- Logs más verbosos (nivel DEBUG)
- Muestra SQL queries en consola
- Configuración menos estricta

**Activar:**
```bash
./mvnw spring-boot:run
# o
./mvnw spring-boot:run -Dspring.profiles.active=dev
```

### Perfil `prod` (Producción)
- Logs optimizados (nivel INFO/WARN)
- SQL queries deshabilitado
- Configuración de seguridad estricta
- Compresión HTTP habilitada
- Connection pooling optimizado

**Activar:**
```bash
./mvnw spring-boot:run -Dspring.profiles.active=prod
```

## Deployment en Producción

### 1. Configurar Variables de Entorno

**No uses archivos `.env` en producción**. En su lugar, configura las variables directamente en tu plataforma de deployment:

#### Heroku
```bash
heroku config:set DB_HOST=tu-db-host.com
heroku config:set DB_PASSWORD=tu-password
heroku config:set JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(64).toString('base64'))")
# ... etc
```

#### AWS Elastic Beanstalk
Agregar variables en: Configuration → Software → Environment properties

#### Docker
```bash
docker run -e DB_HOST=localhost -e DB_PASSWORD=secret -p 8080:8080 latiarcana-backend
```

#### Render/Railway/Fly.io
Agregar en el dashboard de la plataforma o en el archivo de configuración específico.

### 2. Variables Críticas para Producción

Asegúrate de configurar:
- ✅ `JWT_SECRET` - **MUY IMPORTANTE:** Debe ser diferente al de desarrollo
- ✅ `DB_PASSWORD` - Contraseña de base de datos de producción
- ✅ `SMTP_PASSWORD` - Credenciales reales de email
- ✅ `EFIPAY_CLIENT_SECRET` - Credenciales reales de pago
- ✅ `CORS_ALLOWED_ORIGINS` - Solo tus dominios reales
- ✅ `SPRING_PROFILES_ACTIVE=prod` - Activar perfil de producción

## Verificar Configuración

Después de configurar las variables, verifica que funcionen:

```bash
# Iniciar aplicación
./mvnw spring-boot:run

# Verificar endpoints
curl http://localhost:8080/actuator/health
curl http://localhost:8080/api/services
```

## Seguridad

⚠️ **NUNCA:**
- Subir archivos `.env` a Git
- Hardcodear secretos en el código
- Compartir `JWT_SECRET` públicamente
- Usar las mismas credenciales en dev y prod

✅ **SIEMPRE:**
- Usar `.env` solo en desarrollo local
- Mantener `.env` en `.gitignore`
- Rotar secretos periódicamente
- Usar diferentes credenciales por entorno

## Troubleshooting

### "Property 'jwt.secret' is an unknown property"
Este warning es normal. Son propiedades personalizadas que se leen con `@Value` en el código.

### "Could not connect to database"
Verifica que PostgreSQL esté corriendo y las credenciales sean correctas.

### "CORS error from frontend"
Asegúrate de que `CORS_ALLOWED_ORIGINS` incluya el dominio de tu frontend.

### "Mail sending failed"
- Para Gmail, asegúrate de usar App Password, no tu contraseña regular
- Verifica que la autenticación en 2 pasos esté habilitada
