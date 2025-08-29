# 🐳 Despliegue con Docker

## 📋 Prerrequisitos

- Docker instalado y ejecutándose
- Node.js (para desarrollo local)

## 🚀 Despliegue Rápido

### 1. Construir la imagen
```bash
docker build -t api-pract20-azure .
```

### 2. Ejecutar el contenedor
```bash
docker run -d --name api-pract20-azure -p 3031:3031 --restart unless-stopped api-pract20-azure
```

## 🔧 Comandos de Gestión

### Ver logs
```bash
docker logs -f api-pract20-azure
```

### Detener contenedor
```bash
docker stop api-pract20-azure
```

### Reiniciar contenedor
```bash
docker restart api-pract20-azure
```

### Acceder al contenedor
```bash
docker exec -it api-pract20-azure bash
```

## 🔄 Actualización

### 1. Detener y eliminar contenedor existente
```bash
docker stop api-pract20-azure
docker rm api-pract20-azure
```

### 2. Reconstruir y ejecutar
```bash
docker build -t api-pract20-azure .
docker run -d --name api-pract20-azure -p 3031:3031 --restart unless-stopped api-pract20-azure
```

## 🌐 Acceso

- **URL:** http://localhost:3031
- **Health Check:** http://localhost:3031/health
- **Documentación:** http://localhost:3031/api-docs

## 🔍 Troubleshooting

### Puerto ocupado
Si el puerto 3031 está ocupado, cambia el puerto externo:
```bash
docker run -d --name api-pract20-azure -p 3032:3031 --restart unless-stopped api-pract20-azure
```

### Reconstruir sin cache
```bash
docker build --no-cache -t api-pract20-azure .
```

### Ver logs detallados
```bash
docker logs api-pract20-azure
```

### Estadísticas del contenedor
```bash
docker stats api-pract20-azure
```

### Información del contenedor
```bash
docker inspect api-pract20-azure
``` 