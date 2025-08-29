import { Request, Response } from 'express';
import { getBlobCSVContent } from '../utils/blobClient';
import { parse } from 'csv-parse/sync';
import { ApiResponse, CSVRecord } from '../types';

// Controlador dinámico para cualquier ruta de blob
export const generateAzureController = async (req: Request, res: Response) => {
  try {
    const blobPath = req.params.blobPath;
    
    if (!blobPath) {
      const response: ApiResponse = {
        success: false,
        error: 'Nombre del archivo es requerido'
      };
      res.status(400).json(response);
      return;
    }

    // Validar extensión del archivo
    if (!blobPath.toLowerCase().endsWith('.csv')) {
      const response: ApiResponse = {
        success: false,
        error: 'Solo se permiten archivos CSV'
      };
      res.status(400).json(response);
      return;
    }

    // Obtener contenido del CSV desde Azure
    const rawCSV = await getBlobCSVContent("raw", blobPath);
    
    // Parsear CSV
    const records: CSVRecord[] = parse(rawCSV, {
      columns: true,
      skip_empty_lines: true,
      trim: true
    });

    const response: ApiResponse<CSVRecord[]> = {
      success: true,
      data: records,
      message: `Archivo ${blobPath} procesado exitosamente`
    };

    res.json(response);
  } catch (error: any) {
    console.error(`Error al procesar archivo ${req.params.blobPath}:`, error);
    
    let errorMessage = 'Error interno del servidor';
    let statusCode = 500;

    if (error.message.includes('no existe')) {
      errorMessage = error.message;
      statusCode = 404;
    } else if (error.message.includes('Error al acceder')) {
      errorMessage = error.message;
      statusCode = 500;
    }

    const response: ApiResponse = {
      success: false,
      error: errorMessage
    };
    
    res.status(statusCode).json(response);
  }
};


/*
export const getDataSucursales = generateController('pract_09_Data_Sucursal', 'sucursales'); 
export const getDataTiempo = generateController('pract_09_Data_Tiempo', 'tiempo');
export const getDataCategoriaProducto = generateController('pract_09_Data_CategoriaProducto', 'categoria_producto');
export const getDataProveedores = generateController('pract_09_Data_Proveedores', 'proveedores');
export const getDataProductos = generateController('pract_09_Data_Productos', 'productos');
export const getDataClientes = generateController('pract_09_Data_Clientes', 'clientes');
export const getDataMetodosPago = generateController('pract_09_Data_MetodosPago', 'metodos_pago');
export const getDataCanalesVenta = generateController('pract_09_Data_CanalesVenta', 'canales_venta');
export const getDataPromociones = generateController('pract_09_Data_Promociones', 'promociones');
export const getDataEmpleados = generateController('pract_09_Data_Empleados', 'empleados');
export const getDataServicios = generateController('pract_09_Data_Servicios', 'servicios');
export const getDataVentasCabecera = generateController('pract_09_Data_VentasCabecera', 'ventas_cabecera');
export const getDataDetalleVentas = generateController('pract_09_Data_DetalleVentas', 'detalle_ventas');
export const getDataServicioVentas = generateController('pract_09_Data_ServicioVentas', 'servicio_ventas');
export const getDataInventario = generateController('pract_09_Data_Inventario', 'inventario');
export const getDataPedidosOnline = generateController('pract_09_Data_PedidosOnline', 'pedidos_online');
*/