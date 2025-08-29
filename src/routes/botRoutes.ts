import { Router } from 'express';

const router = Router();

/**
 * @swagger
 * /api/bot/webhook:
 *   post:
 *     summary: Webhook para bot de Telegram
 *     description: Endpoint para recibir mensajes del bot de Telegram vía N8N
 *     tags: [Bot]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             description: Datos del mensaje del bot
 *     responses:
 *       200:
 *         description: Webhook recibido correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Webhook recibido correctamente
 *                 data:
 *                   type: object
 *                   description: Datos recibidos del webhook
 *       500:
 *         description: Error interno del servidor
 */
// Ruta para recibir mensajes del bot vía webhook
router.post('/bot/webhook', (req, res) => {
  // Aquí puedes procesar el mensaje recibido desde N8N/Telegram
  // Por ejemplo, reenviar datos, validar, etc.
  res.status(200).json({ message: 'Webhook recibido correctamente', data: req.body });
});

export default router; 