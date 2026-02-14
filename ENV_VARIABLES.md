# Variables de Entorno - Tía Arcana

Esta guía documenta todas las variables de entorno necesarias para ejecutar la aplicación en producción.

## 📋 Backend (Spring Boot)

### Variables Requeridas

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `DB_HOST` | Host de PostgreSQL | `localhost` o `db.railway.app` |
| `DB_PORT` | Puerto de PostgreSQL | `5432` |
| `DB_NAME` | Nombre de la base de datos | `latiarcana` |
| `DB_USERNAME` | Usuario de PostgreSQL | `postgres` |
| `DB_PASSWORD` | Contraseña de PostgreSQL | `tuPasswordSegura123!` |
| `JWT_SECRET` | Secret para JWT (mín. 32 caracteres) | `un-secret-muy-largo-y-seguro-de-al-menos-32-caracteres` |
| `CORS_ALLOWED_ORIGINS` | Dominios permitidos (separados por coma) | `https://latiarcana.com,https://www.latiarcana.com` |
| `SMTP_HOST` | Host del servidor de email | `smtp.gmail.com` |
| `SMTP_PORT` | Puerto SMTP | `587` |
| `SMTP_USERNAME` | Usuario SMTP | `tu-email@gmail.com` |
| `SMTP_PASSWORD` | Contraseña SMTP | `tu-app-password` |
| `SMTP_FROM` | Email remitente | `noreply@latiarcana.com` |

### Variables Opcionales

| Variable | Descripción | Default |
|----------|-------------|---------|
| `SERVER_PORT` | Puerto del servidor | `8080` |
| `JWT_EXPIRATION` | Expiración del JWT en ms | `86400000` (24h) |
| `STORAGE_LOCATION` | Ruta de almacenamiento | `uploads` |
| `MAX_FILE_SIZE` | Tamaño máx. de archivo | `10MB` |
| `LOG_LEVEL` | Nivel de logs | `INFO` |

### 🔐 Cómo Generar JWT_SECRET Seguro

```bash
# Opción 1: usando OpenSSL
openssl rand -base64 64

# Opción 2: usando PowerShell
[Convert]::ToBase64String((1..64 | ForEach-Object { Get-Random -Maximum 256 }))

# Opción 3: Online (menos seguro)
# https://generate-secret.vercel.app/64
```

### 📧 Configurar SMTP con Gmail

1. Habilitar verificación en 2 pasos en tu cuenta de Gmail
2. Ir a: https://myaccount.google.com/apppasswords
3. Crear una contraseña de aplicación para "Correo"
4. Usar esa contraseña en `SMTP_PASSWORD`

**Configuración:**
```properties
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=tu-email@gmail.com
SMTP_PASSWORD=abcd-efgh-ijkl-mnop  # La contraseña de aplicación
SMTP_FROM=noreply@latiarcana.com
```

---

## 🎨 Frontend (Next.js)

### Variables Requeridas

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | URL del backend | `https://api.latiarcana.com` |

### Variables Opcionales

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `NEXT_PUBLIC_GA_ID` | Google Analytics ID | `G-XXXXXXXXXX` |

---

## 🚀 Configuración por Plataforma

### Railway

1. Ve a tu proyecto → Variables
2. Agrega todas las variables requeridas
3. Railway detectará automáticamente `PORT`

**Backend:**
```bash
DB_HOST=tu-db.railway.app
DB_PORT=5432
DB_NAME=railway
DB_USERNAME=postgres
DB_PASSWORD=tu-password-autogenerado
JWT_SECRET=tu-secret-de-64-caracteres
CORS_ALLOWED_ORIGINS=https://tu-frontend.vercel.app
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=tu-email@gmail.com
SMTP_PASSWORD=tu-app-password
SMTP_FROM=noreply@latiarcana.com
SPRING_PROFILES_ACTIVE=prod
```

**Frontend:**
```bash
NEXT_PUBLIC_API_URL=https://tu-backend.railway.app
```

### Render

Similar a Railway, pero con algunas diferencias:
- El puerto viene como variable `PORT`
- La DB puede estar en el mismo servicio o separada

### Vercel (Solo Frontend)

1. Ve a Settings → Environment Variables
2. Agrega `NEXT_PUBLIC_API_URL`

---

## ⚠️ Seguridad

### ✅ Buenas Prácticas

- **NUNCA** commitees archivos `.env` al repositorio
- Usa secretos fuertes y únicos para producción
- Rota las credenciales periódicamente
- Usa diferentes credenciales para dev/staging/prod
- Mantén las variables de entorno en el gestor de secretos de tu plataforma

### ❌ Evitar

- No uses valores por defecto en producción
- No compartas credenciales por email/chat
- No reutilices el mismo JWT_SECRET entre ambientes
- No uses `admin123` como contraseña (como en V5 migration)

---

## 🔍 Verificación

### Backend
```bash
# Verifica que todas las variables estén configuradas
echo $DB_HOST
echo $JWT_SECRET
echo $SMTP_HOST
```

### Frontend
```bash
# Verifica en build time
npm run build

# Deberías ver: Using environment: production
```
