import * as productModel from '../models/products.model.js';

export const getAllProducts = async () => {
  return await productModel.getAllProducts();
};

export const getProductById = async (id) => {
  return await productModel.getProductById(id);
};

export const createProduct = async (productData) => {
  const { name, price, category, stock } = productData;
  if (!name || price === undefined) {
    throw new Error('El nombre y el precio del producto son obligatorios.');
  }
  return await productModel.saveProduct({
    name,
    price: Number(price),
    category: category || 'general',
    stock: stock !== undefined ? Number(stock) : 0
  });
};

export const deleteProduct = async (id) => {
  return await productModel.deleteProduct(id);
};
