---
description: Create an admin user for testing
---

# Create Admin User

Multiple methods to create an admin user for development and testing.

## Method 1: HTTP Endpoint (Easiest)

// turbo

1. **Start the backend server** (if not already running)
2. **Make HTTP request** to create admin:
```powershell
curl http://localhost:8080/api/dev/create-admin
```

**Default credentials:**
- Email: `admin@latiarcana.com`
- Password: `Admin123!`

## Method 2: SQL Script

1. **Run the SQL script**:
```powershell
psql -U postgres -d latiarcana -f c:\Users\Lenovo\Desktop\api-backend\create_admin_user.sql
```

Same credentials as Method 1.

## Method 3: Manual SQL

1. **Connect to database**:
```powershell
psql -U postgres -d latiarcana
```

2. **Insert admin user**:
```sql
INSERT INTO users (email, full_name, password, role, created_at)
VALUES (
  'admin@latiarcana.com',
  'Administrador',
  '$2a$10$YourBcryptHashHere',
  'ADMIN',
  NOW()
) ON CONFLICT (email) DO NOTHING;
```

## Method 4: Promote Existing User

1. **Connect to database**:
```powershell
psql -U postgres -d latiarcana
```

2. **Update user role**:
```sql
UPDATE users 
SET role = 'ADMIN' 
WHERE email = 'your-email@example.com';
```

## Verify Admin Was Created

```sql
SELECT id, email, full_name, role 
FROM users 
WHERE role = 'ADMIN';
```

## Test Admin Login

1. Go to: http://localhost:3000/login
2. Login with admin credentials
3. Access admin panel: http://localhost:3000/admin
