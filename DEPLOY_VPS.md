# 🚀 Despliegue en VPS con PM2 y Nginx

## 📋 Prerrequisitos

- VPS con Ubuntu 20.04+ o similar
- Acceso SSH con permisos de root
- Dominio configurado (opcional)

## 🔧 Configuración del Servidor

### 1. Actualizar sistema
```bash
sudo apt update && sudo apt upgrade -y
```

### 2. Instalar Node.js 20
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### 3. Instalar PM2 globalmente
```bash
sudo npm install -g pm2
```

### 4. Instalar Nginx
```bash
sudo apt install nginx -y
sudo systemctl enable nginx
sudo systemctl start nginx
```

### 5. Configurar firewall
```bash
sudo ufw allow ssh
sudo ufw allow 80
sudo ufw allow 443
sudo ufw allow 3031
sudo ufw enable
```

## 📁 Despliegue de la Aplicación

### 1. Crear directorio de la aplicación
```bash
mkdir -p /var/www/api-pract20-azure
cd /var/www/api-pract20-azure
```

### 2. Clonar repositorio
```bash
git clone <tu-repositorio> .
```

### 3. Instalar dependencias
```bash
npm ci --only=production
```

### 4. Construir la aplicación
```bash
npm run build
```

### 5. Configurar variables de entorno
```bash
cp .env.example .env
nano .env
```

**Variables importantes:**
```bash
NODE_ENV=production
PORT=3031
JWT_SECRET=tu_clave_secreta_muy_segura
AZURE_STORAGE_CONNECTION_STRING=tu_conexion_azure
```

### 6. Configurar PM2
```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

**Verificar estado:**
```bash
pm2 status
pm2 logs api-pract20-azure
```

## 🌐 Configuración de Nginx

### 1. Crear configuración del sitio
```bash
sudo nano /etc/nginx/sites-available/api-pract20-azure
```

**Contenido:**
```nginx
server {
    listen 80;
    server_name tu-dominio.com www.tu-dominio.com;

    location / {
        proxy_pass http://localhost:3031;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 2. Habilitar el sitio
```bash
sudo ln -s /etc/nginx/sites-available/api-pract20-azure /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

## 🔐 Configuración de SSL (Opcional)

### 1. Instalar Certbot
```bash
sudo apt install certbot python3-certbot-nginx -y
```

### 2. Obtener certificado SSL
```bash
sudo certbot --nginx -d tu-dominio.com -d www.tu-dominio.com
```

## 📊 Monitoreo y Mantenimiento

### Ver logs de la aplicación
```bash
pm2 logs api-pract20-azure
```

### Reiniciar aplicación
```bash
pm2 restart api-pract20-azure
```

### Ver estado del sistema
```bash
pm2 monit
htop
```

## 🔄 Actualizaciones

### 1. Ir al directorio de la aplicación
```bash
cd /var/www/api-pract20-azure
```

### 2. Actualizar código
```bash
git pull origin main
npm ci --only=production
npm run build
```

### 3. Reiniciar aplicación
```bash
pm2 restart api-pract20-azure
```

### 4. Verificar logs
```bash
pm2 logs api-pract20-azure
```

## 🌐 Acceso a la Aplicación

- **HTTP:** http://tu-dominio.com
- **HTTPS:** https://tu-dominio.com (si configuraste SSL)
- **Directo:** http://161.132.37.57:3031

## 🔍 Troubleshooting

### Si la aplicación no inicia
```bash
pm2 logs api-pract20-azure --lines 50
pm2 restart api-pract20-azure
```

### Si Nginx no funciona
```bash
sudo nginx -t
sudo systemctl status nginx
sudo journalctl -u nginx
```

### Si el puerto está ocupado
```bash
sudo netstat -tlnp | grep :3031
sudo lsof -i :3031
```

## 🎯 Próximos Pasos

1. **Configurar monitoreo** con herramientas como UptimeRobot
2. **Implementar backups** automáticos
3. **Configurar CI/CD** con GitHub Actions
4. **Agregar logging** centralizado
5. **Implementar rate limiting** en Nginx 