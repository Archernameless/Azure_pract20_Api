#!/bin/bash

# Script de configuración para N8N
echo "🤖 Configurando N8N para integración con tu API..."

# Verificar si N8N está instalado
if ! command -v n8n &> /dev/null; then
    echo "❌ N8N no está instalado. Instalando..."
    
    # Instalar N8N globalmente
    npm install -g n8n
    
    if [ $? -eq 0 ]; then
        echo "✅ N8N instalado correctamente"
    else
        echo "❌ Error al instalar N8N"
        exit 1
    fi
else
    echo "✅ N8N ya está instalado"
fi

# Crear directorio de configuración
mkdir -p ~/.n8n
cd ~/.n8n

# Crear archivo de configuración
cat > .env << EOF
# Configuración de N8N
N8N_BASIC_AUTH_ACTIVE=true
N8N_BASIC_AUTH_USER=admin
N8N_BASIC_AUTH_PASSWORD=admin123

# Configuración de tu API
API_BASE_URL=http://localhost:3031
TELEGRAM_BOT_TOKEN=tu_token_aqui
JWT_SECRET=tu_jwt_secret

# Configuración de base de datos (opcional)
DB_TYPE=sqlite
DB_SQLITE_DATABASE=n8n.db

# Configuración de webhooks
N8N_HOST=localhost
N8N_PORT=5678
N8N_PROTOCOL=http
WEBHOOK_URL=http://localhost:5678
EOF

echo "✅ Archivo de configuración creado en ~/.n8n/.env"

# Crear script de inicio
cat > start-n8n.sh << 'EOF'
#!/bin/bash

# Script de inicio para N8N
echo "🚀 Iniciando N8N..."

# Cargar variables de entorno
source ~/.n8n/.env

# Iniciar N8N
n8n start
EOF

chmod +x start-n8n.sh

echo "✅ Script de inicio creado: ~/.n8n/start-n8n.sh"

# Crear servicio systemd (opcional)
if command -v systemctl &> /dev/null; then
    echo "🔧 Creando servicio systemd..."
    
    sudo tee /etc/systemd/system/n8n.service > /dev/null << EOF
[Unit]
Description=N8N Workflow Automation
After=network.target

[Service]
Type=simple
User=$USER
WorkingDirectory=$HOME/.n8n
Environment=NODE_ENV=production
ExecStart=/usr/bin/n8n start
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF

    sudo systemctl daemon-reload
    sudo systemctl enable n8n
    
    echo "✅ Servicio systemd creado y habilitado"
    echo "📋 Comandos útiles:"
    echo "  Iniciar: sudo systemctl start n8n"
    echo "  Detener: sudo systemctl stop n8n"
    echo "  Estado: sudo systemctl status n8n"
    echo "  Logs: sudo journalctl -u n8n -f"
fi

echo ""
echo "🎉 Configuración completada!"
echo ""
echo "📋 Pasos siguientes:"
echo "1. Edita ~/.n8n/.env con tus credenciales"
echo "2. Ejecuta: ~/.n8n/start-n8n.sh"
echo "3. Accede a: http://localhost:5678"
echo "4. Usuario: admin, Contraseña: admin123"
echo ""
echo "🔗 Recursos útiles:"
echo "- Documentación: https://docs.n8n.io/"
echo "- Comunidad: https://community.n8n.io/"
echo "- GitHub: https://github.com/n8n-io/n8n" 