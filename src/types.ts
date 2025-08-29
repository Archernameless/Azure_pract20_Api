// Tipos para Azure Blob Storage
export interface AzureConfig {
  connectionString: string;
  containerName: string;
}

// Tipos para usuarios
export interface User {
  id: number;
  username: string;
  role: string;
}

// Tipos para autenticación
export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    username: string;
    role: string;
  };
}

// Tipos para respuestas de API
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Tipos para archivos CSV
export interface CSVRecord {
  [key: string]: string | number;
}

// Tipos para configuración de base de datos
export interface DatabaseConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
}
