import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { ApiResponse } from '../types';

// Extender la interfaz Request para incluir el usuario
declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: number;
        username: string;
        role: string;
      };
    }
  }
}

export const verifyToken = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      const response: ApiResponse = {
        success: false,
        error: 'Token de autorización requerido'
      };
      res.status(401).json(response);
      return;
    }

    const token = authHeader.split(' ')[1];
    
    if (!token) {
      const response: ApiResponse = {
        success: false,
        error: 'Formato de token inválido. Use: Bearer <token>'
      };
      res.status(401).json(response);
      return;
    }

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

    const decoded = jwt.verify(token, jwtSecret) as {
      userId: number;
      username: string;
      role: string;
    };

    req.user = decoded;
    next();
  } catch (error) {
    console.error('Error verificando token:', error);
    
    let errorMessage = 'Token inválido';
    if (error instanceof jwt.TokenExpiredError) {
      errorMessage = 'Token expirado';
    } else if (error instanceof jwt.JsonWebTokenError) {
      errorMessage = 'Token malformado';
    }

    const response: ApiResponse = {
      success: false,
      error: errorMessage
    };
    res.status(401).json(response);
  }
};

// Middleware para verificar roles específicos
export const requireRole = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      const response: ApiResponse = {
        success: false,
        error: 'Usuario no autenticado'
      };
      res.status(401).json(response);
      return;
    }

    if (!roles.includes(req.user.role)) {
      const response: ApiResponse = {
        success: false,
        error: 'Acceso denegado. Permisos insuficientes'
      };
      res.status(403).json(response);
      return;
    }

    next();
  };
};
