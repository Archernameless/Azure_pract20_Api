const bcrypt = require('bcrypt');

async function generateHash(password) {
  const saltRounds = 10;
  const hash = await bcrypt.hash(password, saltRounds);
  console.log(`Contraseña: ${password}`);
  console.log(`Hash: ${hash}`);
  return hash;
}

// Generar hashes para usuarios de ejemplo
async function main() {
  console.log('🔐 Generando hashes de contraseñas...\n');
  
  await generateHash('admin123');
  console.log('---');
  await generateHash('user123');
  console.log('---');
  await generateHash('password123');
  
  console.log('\n✅ Hashes generados. Copia estos hashes al controlador de autenticación.');
}

main().catch(console.error);
