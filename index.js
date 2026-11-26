import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

import productsRoutes from './src/routes/products.routes.js';
import authRoutes from './src/routes/auth.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(cors());
app.use(bodyParser.json());

// Rutas principales
app.use('/api/products', productsRoutes);
app.use('/auth', authRoutes);

// Ruta de prueba / estado del servidor
app.get('/', (req, res) => {
  res.status(200).json({ message: 'API REST TechLab funcionando correctamente' });
});

// Middleware para rutas desconocidas (404)
app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    message: `No se encontró el recurso solicitado: ${req.method} ${req.originalUrl}`
  });
});

// Middleware global de manejo de errores (500)
app.use((err, req, res, next) => {
  console.error('Error inesperado:', err);
  res.status(err.status || 500).json({
    error: 'Error interno del servidor',
    message: err.message || 'Ocurrió un error inesperado'
  });
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

export default app;


