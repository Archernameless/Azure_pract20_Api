# API Práctica 20 - Azure con TypeScript y Docker

## 🚀 Despliegue con Docker Desktop

### Prerrequisitos
- Docker Desktop instalado y ejecutándose
- Node.js (para desarrollo local)

### 📋 Pasos para desplegar

1. **Clonar el repositorio**
   ```bash
   git clone <tu-repositorio>
   cd Api_pract20_Azure
   ```

2. **Configurar variables de entorno**
   ```bash
   # Copiar el archivo de ejemplo
   cp .env.example .env
   
   # Editar las variables necesarias
   # - JWT_SECRET: Clave secreta para JWT
   # - AZURE_STORAGE_CONNECTION_STRING: Conexión a Azure Blob Storage
   ```

3. **Construir y ejecutar con Docker Compose**
   ```bash
   docker-compose up --build
   ```

4. **Para ejecutar en segundo plano**
   ```bash
   docker-compose up -d --build
   ```

5. **Para detener los contenedores**
   ```bash
   docker-compose down
   ```

### 🔧 Comandos útiles

- **Ver logs en tiempo real:**
  ```bash
  docker-compose logs -f
  ```

- **Reconstruir sin cache:**
  ```bash
  docker-compose up --build --force-recreate
  ```

- **Acceder al contenedor:**
  ```bash
  docker exec -it api-pract20-azure bash
  ```

### 🌐 Acceso a la API

Una vez desplegado, la API estará disponible en:
- **URL:** http://localhost:3031
- **Puerto:** 3031
- **Health Check:** http://localhost:3031/health
- **Documentación Swagger:** http://localhost:3031/api-docs

### 🔐 Autenticación

La API utiliza JWT para autenticación. Para obtener un token:

```bash
curl -X POST http://localhost:3031/api/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123"}'
```

**Usuarios disponibles:**
- `admin` / `admin123` (rol: admin)
- `user` / `user123` (rol: user)

### 📡 Endpoints Disponibles

#### Públicos
- `POST /api/login` - Autenticación de usuarios

#### Protegidos (requieren JWT)
- `GET /api/blob/:filename` - Obtener archivo CSV desde Azure
- `GET /api/blobs` - Listar archivos disponibles (solo admin)
- `POST /api/bot/webhook` - Webhook para bot de Telegram

#### Sistema
- `GET /health` - Health check de la API

### 📁 Estructura del proyecto

```
Api_pract20_Azure/
├── src/
│   ├── app.ts          # Configuración de Express
│   ├── server.ts       # Servidor principal
│   ├── types.ts        # Definiciones de tipos TypeScript
│   ├── controllers/    # Controladores
│   ├── routes/         # Rutas de la API
│   ├── services/       # Lógica de negocio
│   ├── middlewares/    # Middlewares (auth, roles)
│   ├── database/       # Configuración de BD
│   └── utils/          # Utilidades (Azure Blob)
├── scripts/
│   └── generate-password.js  # Generador de hashes
├── Dockerfile          # Configuración de Docker
├── docker-compose.yml  # Orquestación de contenedores
└── package.json        # Dependencias del proyecto
```

### 🔍 Troubleshooting

**Si el puerto 3031 está ocupado:**
- Cambia el puerto en `docker-compose.yml`:
  ```yaml
  ports:
    - "3032:3031"  # Puerto externo:interno
  ```

**Si hay problemas con node_modules:**
- Elimina la carpeta node_modules local y reconstruye:
  ```bash
  rm -rf node_modules
  docker-compose up --build
  ```

**Si faltan variables de entorno:**
- Verifica que el archivo `.env` existe y tiene todas las variables requeridas
- La aplicación se detendrá si faltan variables críticas

**Para desarrollo local sin Docker:**
```bash
npm install
npm run dev
```

### 🔐 Generar contraseñas hasheadas

Para agregar nuevos usuarios, genera hashes de contraseñas:

```bash
node scripts/generate-password.js
```

### 🛡️ Mejoras de Seguridad Implementadas

- ✅ Autenticación JWT robusta
- ✅ Middleware de roles y permisos
- ✅ Validación de entrada
- ✅ CORS configurado de forma segura
- ✅ Manejo centralizado de errores
- ✅ Variables de entorno validadas
- ✅ Logging estructurado
- ✅ Graceful shutdown

### 📊 Características Técnicas

- **TypeScript** con configuración estricta
- **Express.js** con middleware personalizado
- **Azure Blob Storage** para archivos CSV
- **JWT** para autenticación
- **Docker** para containerización
- **MySQL** (configurado, no activo)
- **CORS** configurado de forma segura
- **Swagger/OpenAPI** para documentación interactiva

---

## 🎯 Próximos Pasos

1. **Personalizar endpoints** según tus necesidades
2. **Configurar base de datos** (MySQL o PostgreSQL)
3. **Agregar validaciones** específicas para tu dominio
4. **Implementar tests** unitarios y de integración
5. **Configurar CI/CD** para tu repositorio
6. **Agregar logging** más detallado
7. **Implementar rate limiting** para seguridad

## 📝 Licencia

MIT License - Libre para uso personal y comercial

