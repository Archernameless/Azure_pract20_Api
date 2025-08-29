import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import mainRouter from './routes/routes';
import authRoutes from './routes/authRoutes';
import botRoutes from './routes/botRoutes';


dotenv.config();

// Validar variables de entorno críticas
const requiredEnvVars = ['JWT_SECRET', 'AZURE_STORAGE_CONNECTION_STRING'];
const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

if (missingVars.length > 0) {
  console.error('❌ Variables de entorno faltantes:', missingVars);
  console.error('Por favor, configura las variables de entorno requeridas');
  process.exit(1);
}

const app = express();

// Configuración de Swagger
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Práctica 20 - Azure con TypeScript',
      version: '1.0.0',
      description: 'API REST para práctica con TypeScript, Express y Azure Blob Storage',
      contact: {
        name: 'Tu Nombre',
        email: 'tu-email@ejemplo.com'
      }
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 3031}`,
        description: 'Servidor de desarrollo'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: ['./src/routes/*.ts', './src/controllers/*.ts']
};

const specs = swaggerJsdoc(swaggerOptions);

// Configuración de CORS más segura
const corsOptions = {
  origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3031', 'http://localhost:3001'],
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
};

app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Middleware de logging básico
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'API Documentation'
}));

// Middleware de manejo de errores global
app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error no manejado:', error);
  res.status(500).json({
    success: false,
    error: 'Error interno del servidor'
  });
});

// Rutas públicas
app.use('/api', authRoutes);

// Rutas del bot de Telegram
app.use('/api', botRoutes);

// Rutas protegidas (clientes, productos, etc.)
app.use('/api', mainRouter);

// Ruta de health check
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'API funcionando correctamente',
    timestamp: new Date().toISOString(),
    swagger: `http://localhost:${process.env.PORT || 3031}/api-docs`
  });
});

export default app;