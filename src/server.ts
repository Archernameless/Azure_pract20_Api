import app from './app';

const PORT = process.env.PORT || 3031;

console.log('🔌 Iniciando servidor...');
console.log(`📋 Entorno: ${process.env.NODE_ENV || 'development'}`);
console.log(`🌐 Puerto: ${PORT}`);

const server = app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
  console.log(`🔍 Health check disponible en http://localhost:${PORT}/health`);
}).on('error', (error: any) => {
  console.error('❌ Error al iniciar el servidor:', error);
  process.exit(1);
});

// Manejo graceful de cierre
process.on('SIGTERM', () => {
  console.log('🛑 Recibida señal SIGTERM, cerrando servidor...');
  server.close(() => {
    console.log('✅ Servidor cerrado correctamente');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('🛑 Recibida señal SIGINT, cerrando servidor...');
  server.close(() => {
    console.log('✅ Servidor cerrado correctamente');
    process.exit(0);
  });
});

// Manejo de errores no capturados
process.on('uncaughtException', (error) => {
  console.error('💥 Error no capturado:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('💥 Promesa rechazada no manejada:', reason);
  process.exit(1);
});