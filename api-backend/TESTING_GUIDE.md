# Guía de Pruebas - La Tía Arcana

## ✅ 1. Verificar Conexión Frontend ↔ Backend

### Abrir en navegador:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080/api/services (debería devolver JSON)
- **Swagger**: http://localhost:8080/swagger-ui.html

### Probar desde consola del navegador (F12):
```javascript
fetch('http://localhost:8080/api/services')
  .then(r => r.json())
  .then(console.log)
```
✅ Si devuelve datos → **Conexión OK**

---

## 👤 2. Crear Usuario Normal

### Desde el Frontend:
1. Ir a: http://localhost:3000/registro
2. Llenar formulario:
   - Nombre: Tu Nombre
   - Email: test@ejemplo.com
   - Contraseña: Test123!
3. Click en **Registrarse**

### Verificar en Base de Datos:
```sql
-- En PostgreSQL
\c latiarcana
SELECT * FROM users WHERE email = 'test@ejemplo.com';
```
✅ Debería aparecer con `role = 'USER'`

---

## 🔑 3. Crear Usuario ADMIN

### Opción A: Desde SQL (Recomendado)
```bash
# En terminal PowerShell
psql -U postgres -d latiarcana -f c:\Users\Lenovo\Desktop\api-backend\create_admin_user.sql
```

**Credenciales del admin:**
- Email: `admin@latiarcana.com`
- Password: `Admin123!`

### Opción B: Modificar usuario existente
```sql
-- En PostgreSQL
UPDATE users 
SET role = 'ADMIN' 
WHERE email = 'test@ejemplo.com';
```

---

## 🧪 4. Probar Login y Panel Admin

### 4.1 Login Normal
1. Ir a: http://localhost:3000/login
2. Usar credenciales de usuario/admin
3. ✅ Debería redirigir al dashboard

### 4.2 Probar API Protegidas
```javascript
// En consola del navegador (F12)
// Primero hacer login en la web, luego:

// Verificar token guardado
console.log(localStorage.getItem('token'));

// Probar endpoint protegido
fetch('http://localhost:8080/api/admin/services', {
  headers: {
    'Authorization': 'Bearer ' + localStorage.getItem('token')
  }
}).then(r => r.json()).then(console.log);
```

---

## 📊 5. Verificar Base de Datos

### Conectar a PostgreSQL:
```powershell
psql -U postgres -d latiarcana
```

### Queries útiles:
```sql
-- Ver todos los usuarios
SELECT id, email, full_name, role FROM users;

-- Ver órdenes
SELECT * FROM orders ORDER BY created_at DESC LIMIT 10;

-- Ver servicios
SELECT * FROM services;

-- Ver testimonios
SELECT * FROM testimonials;

-- Ver refresh tokens activos
SELECT * FROM refresh_tokens WHERE expiry_date > NOW();

-- Ver logs de auditoría
SELECT * FROM audit_logs ORDER BY event_date DESC LIMIT 20;
```

---

## 🎯 6. Flujo Completo de Prueba

### Paso a paso:
1. ✅ **Registro** → http://localhost:3000/registro
2. ✅ **Login** → http://localhost:3000/login  
3. ✅ **Ver servicios** → http://localhost:3000/servicios
4. ✅ **Reservar cita** → http://localhost:3000/reservar/1
5. ✅ **Ver dashboard** (si admin) → http://localhost:3000/admin
6. ✅ **Verificar BD** → psql

---

## 🔍 Troubleshooting

### CORS Error:
- Verificar que backend permite origin `localhost:3000`
- Revisar console del navegador (F12)

### 401 Unauthorized:
- Token expirado → volver a hacer login
- Verificar que el token esté en localStorage

### No conecta a BD:
```powershell
# Verificar PostgreSQL corriendo
Get-Service postgresql*
# Si no está: Start-Service postgresql-x64-15
```

### Backend no responde:
```powershell
# Verificar puerto 8080 abierto
netstat -ano | findstr ":8080"
```
