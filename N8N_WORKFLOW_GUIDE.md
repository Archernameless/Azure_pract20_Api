# 🤖 Guía de Workflow N8N para Bot de Telegram

## 📋 Prerrequisitos

1. **N8N instalado y funcionando** (http://localhost:5678)
2. **Tu API funcionando** (http://localhost:3031 o en producción)
3. **Bot de Telegram configurado** con @BotFather

## 🔧 Configuración del Bot

### 1. Crear bot con @BotFather
- Envía `/newbot` a @BotFather
- Elige un nombre para tu bot
- Elige un username (debe terminar en 'bot')
- Guarda el token del bot

### 2. Configurar webhook
```bash
curl -X POST "https://api.telegram.org/bot<TU_TOKEN>/setWebhook" \
  -H "Content-Type: application/json" \
  -d '{"url": "http://tu-dominio.com/api/bot/webhook"}'
```

## 🚀 Workflow de Autenticación

### 1. Trigger: Webhook de Telegram
- **Tipo:** Webhook
- **HTTP Method:** POST
- **Path:** `/telegram-webhook`
- **Response Mode:** Response Node

### 2. Extraer datos del mensaje
```javascript
// Extraer información del mensaje
const message = $input.first().json.message;
const chatId = message.chat.id;
const text = message.text;
const username = message.from.username;

// Respuesta inicial
return {
  chat_id: chatId,
  text: `¡Hola ${username}! Por favor, envía tu usuario y contraseña separados por espacio.`
};
```

### 3. Enviar a tu API
```javascript
// Configurar request a tu API
const credentials = text.split(' ');
const username = credentials[0];
const password = credentials[1];

// Llamar a tu endpoint de login
const response = await $http.post({
  url: "http://localhost:3031/api/login",
  json: {
    username: username,
    password: password
  }
});

// Procesar respuesta
if (response.status === 200) {
  const token = response.data.token;
  return {
    chat_id: chatId,
    text: `✅ Autenticación exitosa! Token: ${token}`
  };
} else {
  return {
    chat_id: chatId,
    text: "❌ Error de autenticación. Verifica tus credenciales."
  };
}
```

## 🔐 Workflow de Verificación de Token

### 1. Trigger: Comando /verify
```javascript
if (text === '/verify') {
  return {
    chat_id: chatId,
    text: "🔐 Envía tu token JWT para verificar su validez."
  };
}
```

### 2. Verificar token con tu API
```javascript
// Verificar token
const token = text;
const response = await $http.get({
  url: "http://localhost:3031/api/verify",
  headers: {
    'Authorization': `Bearer ${token}`
  }
});

if (response.status === 200) {
  return {
    chat_id: chatId,
    text: "✅ Token válido! Acceso autorizado."
  };
} else {
  return {
    chat_id: chatId,
    text: "❌ Token inválido o expirado."
  };
}
```

## 📊 Workflow de Consulta de Datos

### 1. Trigger: Comando /data
```javascript
if (text === '/data') {
  return {
    chat_id: chatId,
    text: "📊 Envía el nombre del archivo CSV que quieres consultar."
  };
}
```

### 2. Obtener datos de Azure Blob
```javascript
// Obtener archivo CSV
const filename = text;
const response = await $http.get({
  url: `http://localhost:3031/api/blob/${filename}`,
  headers: {
    'Authorization': `Bearer ${token}`
  }
});

if (response.status === 200) {
  const csvData = response.data;
  return {
    chat_id: chatId,
    text: `📊 Datos del archivo ${filename}:\n\n${csvData}`
  };
} else {
  return {
    chat_id: chatId,
    text: "❌ Error al obtener datos. Verifica el nombre del archivo."
  };
}
```

## 🎯 Workflow Completo

### Estructura del workflow:
1. **Webhook Trigger** → Recibe mensajes de Telegram
2. **Switch** → Determina el tipo de comando
3. **HTTP Request** → Llama a tu API
4. **Telegram** → Envía respuesta al usuario

### Comandos disponibles:
- `/start` → Inicio del bot
- `/login` → Autenticación
- `/verify` → Verificar token
- `/data` → Consultar datos CSV
- `/help` → Ayuda

## 🔧 Configuración de Variables

### Variables de entorno en N8N:
```bash
export TELEGRAM_BOT_TOKEN="tu_token_aqui"
export API_BASE_URL="http://localhost:3031"
export JWT_SECRET="tu_jwt_secret"
```

### Variables en el workflow:
- `{{ $env.TELEGRAM_BOT_TOKEN }}`
- `{{ $env.API_BASE_URL }}`
- `{{ $env.JWT_SECRET }}`

## 🚀 Despliegue

### 1. Exportar workflow
- Guarda tu workflow en N8N
- Exporta como JSON
- Guarda en tu repositorio

### 2. Importar en producción
- Sube el archivo JSON a tu N8N de producción
- Configura las variables de entorno
- Activa el workflow

### 3. Configurar webhook
```bash
curl -X POST "https://api.telegram.org/bot<TU_TOKEN>/setWebhook" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://tu-dominio.com/api/bot/webhook"}'
```

## 🔍 Troubleshooting

### Bot no responde:
- Verifica que el webhook esté configurado
- Revisa los logs de N8N
- Verifica que tu API esté funcionando

### Error de autenticación:
- Verifica las credenciales del bot
- Revisa la configuración de JWT
- Verifica los logs de tu API

### Problemas de CORS:
- Configura CORS en tu API
- Verifica las URLs permitidas
- Revisa los headers de la petición

## 📚 Recursos Adicionales

- [Documentación de Telegram Bot API](https://core.telegram.org/bots/api)
- [Documentación de N8N](https://docs.n8n.io/)
- [Guía de Webhooks](https://core.telegram.org/bots/webhooks) 