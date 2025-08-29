#!/bin/bash

# Script de despliegue para Docker
echo "🐳 Desplegando API con Docker..."

# Detener y eliminar contenedor existente
docker stop api-pract20-azure 2>/dev/null || true
docker rm api-pract20-azure 2>/dev/null || true

# Construir nueva imagen
echo "🔨 Construyendo imagen..."
docker build -t api-pract20-azure .

# Ejecutar nuevo contenedor
echo "🚀 Ejecutando contenedor..."
docker run -d \
  --name api-pract20-azure \
  -p 3031:3031 \
  --restart unless-stopped \
  api-pract20-azure

# Verificar estado
echo "✅ Verificando estado..."
sleep 3

if docker ps | grep -q api-pract20-azure; then
  echo "🎉 API desplegada exitosamente!"
  echo "📊 Estado del contenedor:"
  docker ps | grep api-pract20-azure
  echo "📝 Logs recientes:"
  docker logs api-pract20-azure
else
  echo "❌ Error al desplegar la API"
  exit 1
fi

echo ""
echo "🔗 Comandos útiles:"
echo "  Ver logs: docker logs -f api-pract20-azure"
echo "  Detener: docker stop api-pract20-azure"
echo "  Reiniciar: docker restart api-pract20-azure" 