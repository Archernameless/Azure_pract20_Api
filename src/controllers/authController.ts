import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { LoginRequest, LoginResponse, ApiResponse } from '../types';

// Simulación de base de datos de usuarios (en producción usar BD real)
const users = [
  {
    id: 1,
    username: 'admin',
    password: '$2b$10$rQZ8K9vX2mN3pL4qR5sT6uV7wX8yZ9aA0bB1cC2dE3fF4gG5hH6iI7jJ8kK9lL0mM1nN2oO3pP4qQ5rR6sS7tT8uU9vV0wW1xX2yY3zZ',
    role: 'admin'
  },
  {
    id: 2,
    username: 'user',
    password: '$2b$10$rQZ8K9vX2mN3pL4qR5sT6uV7wX8yZ9aA0bB1cC2dE3fF4gG5hH6iI7jJ8kK9lL0mM1nN2oO3pP4qQ5rR6sS7tT8uU9vV0wW1xX2yY3zZ',
    role: 'user'
  }
];

export const loginController = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password }: LoginRequest = req.body;

    // Validación de entrada
    if (!username || !password) {
      const response: ApiResponse = {
        success: false,
        error: 'Username y password son requeridos'
      };
      res.status(400).json(response);
      return;
    }

    // Buscar usuario
    const user = users.find(u => u.username === username);
    if (!user) {
      const response: ApiResponse = {
        success: false,
        error: 'Credenciales inválidas'
      };
      res.status(401).json(response);
      return;
    }

    // Verificar contraseña (en producción usar bcrypt.compare)
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      const response: ApiResponse = {
        success: false,
        error: 'Credenciales inválidas'
      };
      res.status(401).json(response);
      return;
    }

    // Generar token
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      console.error('JWT_SECRET no configurado');
      const response: ApiResponse = {
        success: false,
        error: 'Error de configuración del servidor'
      };
      res.status(500).json(response);
      return;
    }

    const token = jwt.sign(
      { 
        userId: user.id, 
        username: user.username, 
        role: user.role 
      }, 
      jwtSecret, 
      { expiresIn: '24h' }
    );

    const response: ApiResponse<LoginResponse> = {
      success: true,
      data: {
        token,
        user: {
          username: user.username,
          role: user.role
        }
      },
      message: 'Login exitoso'
    };

    res.status(200).json(response);
  } catch (error) {
    console.error('Error en login:', error);
    const response: ApiResponse = {
      success: false,
      error: 'Error interno del servidor'
    };
    res.status(500).json(response);
  }
};