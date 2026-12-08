import * as productService from '../services/products.service.js';

export const getAllProducts = async (req, res) => {
  try {
    const products = await productService.getAllProducts();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error al consultar productos.', error: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await productService.getProductById(id);
    if (product) {
      res.status(200).json(product);
    } else {
      res.status(404).json({ message: `Producto con ID ${id} no encontrado (404).` });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error al consultar producto.', error: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, price, category, stock } = req.body;
    if (!name || price === undefined) {
      return res.status(400).json({ message: 'El nombre y el precio son obligatorios (400).' });
    }
    const newProduct = await productService.createProduct({ name, price, category, stock });
    res.status(201).json({ message: 'Producto creado exitosamente (201).', product: newProduct });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear producto.', error: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await productService.deleteProduct(id);
    if (result) {
      res.status(200).json(result);
    } else {
      res.status(404).json({ message: `No se encontró el producto con ID ${id} para eliminar (404).` });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar producto.', error: error.message });
  }
};