# 🚀 Guía de Deployment - Tía Arcana

Guía completa para desplegar la aplicación Tía Arcana en producción.

---

## 📋 Pre-requisitos

- [ ] Cuenta en plataforma de hosting (Railway, Render, o similar)
- [ ] Base de datos PostgreSQL configurada
- [ ] Dominio (opcional pero recomendado)
- [ ] Servicio de email configurado (Gmail con app password o servicio SMTP)
- [ ] Variables de entorno preparadas (ver [ENV_VARIABLES.md](file:///c:/Users/Lenovo/Desktop/proyectos/Proyectos%20nuevos/Proyectos%20a%20entregar/Tia%20arcana/ENV_VARIABLES.md))

---

## 🎯 Opción Recomendada: Railway + Vercel

### Backend en Railway

**1. Crear proyecto en Railway**
```bash
# Instalar Railway CLI (opcional)
npm install -g @railway/cli

# O usar la interfaz web: https://railway.app
```

**2. Crear servicio PostgreSQL**
- En Railway, click "New" → "Database" → "Add PostgreSQL"
- Railway generará automáticamente las credenciales
- Copia: `DATABASE_URL` o las variables individuales

**3. Configurar Backend**
- Click "New" → "GitHub Repo" → Selecciona tu repositorio
- Root Directory: `/api-backend`
- Build Command: `mvn clean package -DskipTests`
- Start Command: `java -Dspring.profiles.active=prod -jar target/api-backend-0.0.1-SNAPSHOT.jar`

**4. Agregar Variables de Entorno**

Ve a tu servicio → Variables → Add Variables:

```bash
SPRING_PROFILES_ACTIVE=prod
DB_HOST=tu-postgresql.railway.internal
DB_PORT=5432
DB_NAME=railway
DB_USERNAME=postgres
DB_PASSWORD=<autogenerado-por-railway>
JWT_SECRET=<generar-con-openssl-rand-base64-64>
CORS_ALLOWED_ORIGINS=https://tu-dominio-frontend.vercel.app
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=tu-email@gmail.com
SMTP_PASSWORD=<tu-app-password-de-gmail>
SMTP_FROM=noreply@latiarcana.com
```

**5. Deploy**
- Railway detectará cambios automáticamente
- Primer deploy puede tardar 3-5 minutos
- Chequea logs para confirmar que Flyway aplicó migraciones

### Frontend en Vercel

**1. Conectar repositorio**
```bash
# Opción 1: CLI
npm install -g vercel
vercel login
vercel

# Opción 2: Web (más fácil)
# https://vercel.com/new
```

**2. Configurar proyecto**
- Framework: Next.js
- Root Directory: `/templo-digital-frontend`
- Build Command: `npm run build`
- Output Directory: `.next`

**3. Variables de Entorno**

Settings → Environment Variables:

```bash
NEXT_PUBLIC_API_URL=https://tu-backend.railway.app
```

**4. Deploy**
```bash
vercel --prod
```

---

## 🛠️ Comandos de Build

### Backend (Java/Spring Boot)

**Build local:**
```bash
cd api-backend
mvn clean package -DskipTests
```

**Ejecutar JAR en producción:**
```bash
java -Dspring.profiles.active=prod -jar target/api-backend-0.0.1-SNAPSHOT.jar
```

**Con variables de entorno:**
```bash
DB_HOST=localhost DB_PORT=5432 DB_NAME=latiarcana \
DB_USERNAME=postgres DB_PASSWORD=tu-password \
JWT_SECRET=tu-secret CORS_ALLOWED_ORIGINS=http://localhost:3000 \
SPRING_PROFILES_ACTIVE=prod \
java -jar target/api-backend-0.0.1-SNAPSHOT.jar
```

### Frontend (Next.js)

**Build local:**
```bash
cd templo-digital-frontend
npm run build
npm start
```

**Con variables de entorno:**
```bash
NEXT_PUBLIC_API_URL=https://api.latiarcana.com npm run build
npm start
```

---

## 🗄️ Configurar Base de Datos

### Opción 1: PostgreSQL en Railway

Railway crea automáticamente la base de datos. Solo necesitas:

1. Conectarte con las credenciales proporcionadas
2. Las migraciones de Flyway se ejecutarán automáticamente al iniciar el backend

### Opción 2: PostgreSQL Local/Externo

**PowerShell (Windows):**
```powershell
# Conectarse a PostgreSQL
psql -U postgres

# Crear base de datos
CREATE DATABASE latiarcana;
\c latiarcana

# Las tablas se crearán automáticamente con Flyway
```

---

## ✅ Checklist de Deployment

### Antes de Deployment

- [ ] Todas las migraciones de Flyway creadas
- [ ] `application-prod.properties` configurado
- [ ] `.env.production` configurado
- [ ] Variables de entorno documentadas
- [ ] JWT_SECRET generado (64+ caracteres)
- [ ] SMTP configurado y probado
- [ ] Build local exitoso (backend y frontend)

### Durante Deployment

- [ ] Base de datos PostgreSQL creada
- [ ] Variables de entorno configuradas en la plataforma
- [ ] Backend desplegado con perfil `prod`
- [ ] Migraciones de Flyway ejecutadas correctamente
- [ ] Frontend desplegado
- [ ] CORS configurado con dominio de producción

### Después de Deployment

- [ ] Cambiar password del usuario admin por defecto
- [ ] Probar login/registro
- [ ] Probar envío de emails
- [ ] Probar creación de órdenes
- [ ] Configurar dominio personalizado
- [ ] Configurar SSL/HTTPS
- [ ] Configurar monitoreo de logs

---

## 🔍 Verificación

### Backend

**Verificar que está corriendo:**
```bash
curl https://tu-backend.railway.app/actuator/health
```

**Verificar migraciones de Flyway:**
Revisa los logs de Railway para ver:
```
Flyway Community Edition 10.x.x
Successfully validated 5 migrations
Migrating schema "public" to version "1 - create base tables"
...
Successfully applied 5 migrations
```

### Frontend

**Verificar build:**
```bash
npm run build
# Debería completar sin errores
```

**Verificar en navegador:**
- Abre tu dominio
- Inspecciona Network → verifica que llama al backend correcto
- Prueba funcionalidades básicas

---

## 🐛 Troubleshooting

### Backend no inicia

**Error: "Unable to connect to database"**
```
Solución: Verifica DB_HOST, DB_PORT, DB_USERNAME, DB_PASSWORD
```

**Error: "Flyway migration failed"**
```
Solución: 
1. Revisa los logs para ver qué migración falló
2. Conecta directamente a la DB y verifica la tabla flyway_schema_history
3. Si necesitas resetear: DROP DATABASE y CREATE DATABASE latiarcana;
```

**Error: "Access Denied"**
```
Solución: Verifica que DB_USERNAME y DB_PASSWORD sean correctos
```

### Frontend no conecta con Backend

**CORS Error:**
```
Solución: Verifica que CORS_ALLOWED_ORIGINS incluya tu dominio de frontend
Ejemplo: CORS_ALLOWED_ORIGINS=https://latiarcana.vercel.app
```

**404 Not Found:**
```
Solución: Verifica que NEXT_PUBLIC_API_URL apunte al backend correcto
```

### Emails no se envían

**SMTP Auth Failed:**
```
Solución: 
1. Verifica que usas una "App Password" de Gmail, no tu contraseña normal
2. Verifica que la verificación en 2 pasos esté habilitada
3. Prueba con: https://myaccount.google.com/apppasswords
```

---

## 📊 Monitoreo

### Logs en Railway
```bash
# Ver logs en tiempo real en la interfaz web
# O con CLI:
railway logs
```

### Logs en Vercel
```bash
# Interfaz web: Deployments → [tu-deployment] → Logs
# O con CLI:
vercel logs
```

---

## 🔄 Actualizar en Producción

### Backend
```bash
# Railway detecta cambios automáticamente
git push origin main

# O manualmente con CLI:
railway up
```

### Frontend
```bash
# Vercel detecta cambios automáticamente
git push origin main

# O manualmente:
vercel --prod
```

---

## 📞 Soporte

Si encuentras problemas:
1. Revisa los logs de la plataforma
2. Consulta [ENV_VARIABLES.md](file:///c:/Users/Lenovo/Desktop/proyectos/Proyectos%20nuevos/Proyectos%20a%20entregar/Tia%20arcana/ENV_VARIABLES.md) para verificar variables
3. Verifica la guía de troubleshooting arriba
