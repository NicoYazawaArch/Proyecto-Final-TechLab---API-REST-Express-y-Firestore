import {
  getAllProductsModel,
  getProductByIdModel,
  createProductModel,
  deleteProductModel
} from '../models/products.model.js';

export const getAllProductsService = async () => {
  return await getAllProductsModel();
};

export const getProductByIdService = async (id) => {
  return await getProductByIdModel(id);
};

export const createProductService = async (productData) => {
  const newProduct = {
    name: productData.name,
    price: Number(productData.price),
    description: productData.description || '',
    category: productData.category || 'General',
    stock: productData.stock !== undefined ? Number(productData.stock) : 0,
    createdAt: new Date().toISOString()
  };

  return await createProductModel(newProduct);
};

export const deleteProductService = async (id) => {
  return await deleteProductModel(id);
};
