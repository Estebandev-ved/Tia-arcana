---
description: Start the development environment (frontend + backend)
---

# Start Development Environment

This workflow starts both the backend and frontend servers for local development.

## Prerequisites

1. Verify PostgreSQL is running:
```powershell
Get-Service postgresql*
```
If not running: `Start-Service postgresql-x64-15` (adjust version as needed)

2. Ensure the `latiarcana` database exists:
```powershell
psql -U postgres -c "SELECT 1 FROM pg_database WHERE datname='latiarcana'"
```

## Steps

// turbo-all

1. **Start Backend Server**
```powershell
cd c:\Users\Lenovo\Desktop\api-backend
.\mvnw spring-boot:run
```
Wait for: `Started ApiBackendApplication`

2. **Start Frontend Server** (in new terminal)
```powershell
cd c:\Users\Lenovo\Desktop\templo-digital-frontend
npm run dev
```
Wait for: `Ready on http://localhost:3000`

## Verify

- Frontend: http://localhost:3000
- Backend API: http://localhost:8080/api/services
- Swagger UI: http://localhost:8080/swagger-ui.html

## Alternative: Use Quick-Start Script

Double-click: `c:\Users\Lenovo\Desktop\start-dev.bat`

This opens both servers in separate windows automatically.
