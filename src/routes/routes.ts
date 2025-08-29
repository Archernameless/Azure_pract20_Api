import { Router } from 'express';
import { verifyToken, requireRole } from '../middlewares/auth';
import { loginController } from '../controllers/authController';
import { generateAzureController } from '../controllers/controller';

const router = Router();

/**
 * @swagger
 * /api/login:
 *   post:
 *     summary: Autenticar usuario (duplicado en authRoutes)
 *     description: Autentica un usuario y devuelve un token JWT
 *     tags: [Autenticación]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: admin
 *               password:
 *                 type: string
 *                 example: admin123
 *     responses:
 *       200:
 *         description: Login exitoso
 *       401:
 *         description: Credenciales inválidas
 */
router.post('/login', loginController);

/**
 * @swagger
 * /api/blob/{filename}:
 *   get:
 *     summary: Obtener archivo CSV desde Azure Blob Storage
 *     description: Descarga y parsea un archivo CSV desde Azure Blob Storage
 *     tags: [Archivos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: filename
 *         required: true
 *         schema:
 *           type: string
 *         description: Nombre del archivo CSV
 *         example: datos.csv
 *     responses:
 *       200:
 *         description: Archivo procesado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                 message:
 *                   type: string
 *                   example: Archivo datos.csv procesado exitosamente
 *       400:
 *         description: Nombre de archivo requerido o formato inválido
 *       401:
 *         description: Token no proporcionado o inválido
 *       404:
 *         description: Archivo no encontrado
 *       500:
 *         description: Error interno del servidor
 */
// Ruta para blob con parámetro específico (requiere autenticación)
router.get('/blob/:filename', verifyToken, requireRole(['admin', 'user']), (req, res) => {
  const blobPath = req.params.filename;
  if (!blobPath) {
    res.status(400).json({ 
      success: false,
      error: 'Falta el nombre del archivo' 
    });
    return;
  }
  req.params.blobPath = blobPath;
  generateAzureController(req, res);
});

/**
 * @swagger
 * /api/blobs:
 *   get:
 *     summary: Listar archivos disponibles
 *     description: Lista todos los archivos disponibles en el contenedor Azure (solo admin)
 *     tags: [Archivos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de archivos obtenida
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     type: string
 *                   example: ["archivo1.csv", "archivo2.csv"]
 *                 message:
 *                   type: string
 *                   example: Archivos listados exitosamente
 *       401:
 *         description: Token no proporcionado o inválido
 *       403:
 *         description: Acceso denegado - se requiere rol admin
 *       500:
 *         description: Error interno del servidor
 */
// Ruta para listar archivos disponibles (solo admin) - Temporalmente deshabilitada
router.get('/blobs', verifyToken, requireRole(['admin']), async (req, res) => {
  res.json({
    success: true,
    data: [],
    message: 'Funcionalidad temporalmente deshabilitada'
  });
});

export default router;