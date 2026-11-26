import { Router } from 'express';
import {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct
} from '../controllers/products.controller.js';
import { authenticateToken } from '../middlewares/auth.middleware.js';

const router = Router();

// Rutas públicas de lectura
router.get('/', getAllProducts);
router.get('/:id', getProductById);

// Rutas protegidas con JWT
router.post('/create', authenticateToken, createProduct);
router.delete('/:id', authenticateToken, deleteProduct);

export default router;
