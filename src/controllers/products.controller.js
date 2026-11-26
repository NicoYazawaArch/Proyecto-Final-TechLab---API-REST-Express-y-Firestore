import {
  getAllProductsService,
  getProductByIdService,
  createProductService,
  deleteProductService
} from '../services/products.service.js';

export const getAllProducts = async (req, res) => {
  try {
    const products = await getAllProductsService();
    return res.status(200).json(products);
  } catch (error) {
    console.error('Error al obtener productos:', error);
    return res.status(500).json({
      error: 'Error del servidor',
      message: 'No se pudieron obtener los productos desde Firestore'
    });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({
        error: 'Petición incorrecta',
        message: 'El ID del producto es obligatorio'
      });
    }

    const product = await getProductByIdService(id);
    if (!product) {
      return res.status(404).json({
        error: 'Producto no encontrado',
        message: `No existe un producto con el ID: ${id}`
      });
    }

    return res.status(200).json(product);
  } catch (error) {
    console.error('Error al obtener producto por ID:', error);
    return res.status(500).json({
      error: 'Error del servidor',
      message: 'No se pudo consultar el producto en Firestore'
    });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, price, description, category, stock } = req.body;

    if (!name || price === undefined || isNaN(Number(price))) {
      return res.status(400).json({
        error: 'Datos inválidos',
        message: 'Los campos "name" y "price" (numérico) son obligatorios'
      });
    }

    const createdProduct = await createProductService({
      name,
      price,
      description,
      category,
      stock
    });

    return res.status(201).json({
      message: 'Producto creado exitosamente',
      product: createdProduct
    });
  } catch (error) {
    console.error('Error al crear producto:', error);
    return res.status(500).json({
      error: 'Error del servidor',
      message: 'No se pudo guardar el producto en Firestore'
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({
        error: 'Petición incorrecta',
        message: 'El ID del producto es obligatorio'
      });
    }

    const deleted = await deleteProductService(id);
    if (!deleted) {
      return res.status(404).json({
        error: 'Producto no encontrado',
        message: `No existe un producto con el ID: ${id}`
      });
    }

    return res.status(200).json({
      message: `Producto con ID ${id} eliminado exitosamente`
    });
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    return res.status(500).json({
      error: 'Error del servidor',
      message: 'No se pudo eliminar el producto de Firestore'
    });
  }
};
