# 🔮 Tía Arcana - Plataforma de Servicios Esotéricos

**Tía Arcana** es una plataforma web moderna y escalable diseñada para la gestión y venta de servicios esotéricos y productos digitales. Este repositorio contiene el código fuente completo de la solución, dividida en una arquitectura profesional de microservicios (Backend) y cliente (Frontend).

## 🚀 Características Principales

Esta solución entrega una experiencia completa tanto para la administración del negocio como para el usuario final:

*   **🛒 E-commerce & Reservas:** Sistema robusto para la venta de productos y agendamiento de citas.
*   **🔐 Autenticación Segura:** Login y Registro de usuarios con seguridad JWT.
*   **🎟️ Sistema de Cupones:** Gestión de descuentos y promociones dinámicas.
*   **🛡️ Panel de Administración:** Dashboard para gestionar usuarios, órdenes, citas y contenido.
*   **📧 Notificaciones:** Sistema de correos automáticos para confirmaciones y avisos.
*   **📱 Diseño Responsive:** Interfaz moderna y adaptable a móviles (Mobile-First).

## 🛠️ Stack Tecnológico

El proyecto está construido con las tecnologías más demandadas y robustas del mercado actual:

### Frontend (Cliente)
*   **Framework:** Next.js 16 (App Router) - Lo último en React.
*   **UI/Estilos:** TailwindCSS v4, Lucide React.
*   **Lenguaje:** TypeScript / React 19.

### Backend (API)
*   **Framework:** Java Spring Boot 3.
*   **Base de Datos:** PostgreSQL.
*   **Seguridad:** Spring Security + JWT.
*   **Migraciones:** Flyway para control de versiones de base de datos.
*   **Build Tool:** Maven.

## 📂 Estructura del Proyecto

```bash
Tia-Arcana/
├── api-backend/              # Código fuente del servidor (Spring Boot)
├── templo-digital-frontend/  # Código fuente del cliente (Next.js)
├── DEPLOYMENT.md             # Guía detallada de despliegue
└── ENV_VARIABLES.md          # Referencia de variables de entorno
```

## ⚡ Guía de Inicio Rápido

### Prerrequisitos
*   Java 17+ y Maven
*   Node.js 18+ y npm
*   PostgreSQL

### 1. Configuración del Backend
```bash
cd api-backend
# Configura tu base de datos en application.properties o variables de entorno
mvn clean install
mvn spring-boot:run
```

### 2. Configuración del Frontend
```bash
cd templo-digital-frontend
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`.

## 🚢 Despliegue (Deployment)

El proyecto está totalmente configurado para despliegue en la nube:
*   **Frontend:** Optimizado para Vercel.
*   **Backend:** Configurado para Railway o Render (Docker ready).

Consulta `DEPLOYMENT.md` para la guía paso a paso de puesta en producción.
