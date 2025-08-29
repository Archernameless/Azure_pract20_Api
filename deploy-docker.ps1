# Script de despliegue para Docker en PowerShell
Write-Host "🐳 Desplegando API con Docker..." -ForegroundColor Green

# Detener y eliminar contenedor existente
docker stop api-pract20-azure 2>$null
docker rm api-pract20-azure 2>$null

# Construir nueva imagen
Write-Host "🔨 Construyendo imagen..." -ForegroundColor Yellow
docker build -t api-pract20-azure .

# Ejecutar nuevo contenedor
Write-Host "🚀 Ejecutando contenedor..." -ForegroundColor Yellow
docker run -d --name api-pract20-azure -p 3031:3031 --restart unless-stopped api-pract20-azure

# Verificar estado
Write-Host "✅ Verificando estado..." -ForegroundColor Yellow
Start-Sleep -Seconds 3

if (docker ps | Select-String "api-pract20-azure") {
    Write-Host "🎉 API desplegada exitosamente!" -ForegroundColor Green
    Write-Host "📊 Estado del contenedor:" -ForegroundColor White
    docker ps | Select-String "api-pract20-azure"
    Write-Host "📝 Logs recientes:" -ForegroundColor White
    docker logs api-pract20-azure
} else {
    Write-Host "❌ Error al desplegar la API" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "🔗 Comandos útiles:" -ForegroundColor Cyan
Write-Host "  Ver logs: docker logs -f api-pract20-azure" -ForegroundColor White
Write-Host "  Detener: docker stop api-pract20-azure" -ForegroundColor White
Write-Host "  Reiniciar: docker restart api-pract20-azure" -ForegroundColor White 