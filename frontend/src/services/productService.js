import api from './api';

const productService = {
  // Get all products
  getAllProducts: async () => {
    try {
      const response = await api.get('/products');
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch products';
    }
  },

  // Get product by ID
  getProductById: async (id) => {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch product';
    }
  },

  // Get products by category
  getProductsByCategory: async (category) => {
    try {
      const response = await api.get(`/products/category/${category}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch products';
    }
  },

  // Get sale products
  getSaleProducts: async () => {
    try {
      const response = await api.get('/products/sale');
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch sale products';
    }
  },

  // Admin: Create product
  createProduct: async (productData) => {
    try {
      const response = await api.post('/admin/products', productData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to create product';
    }
  },

  // Admin: Update product
  updateProduct: async (id, productData) => {
    try {
      const response = await api.put(`/admin/products/${id}`, productData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to update product';
    }
  },

  // Admin: Delete product
  deleteProduct: async (id) => {
    try {
      await api.delete(`/admin/products/${id}`);
    } catch (error) {
      throw error.response?.data?.error || 'Failed to delete product';
    }
  },

  // Admin: Set sale price
  setSalePrice: async (id, salePrice) => {
    try {
      const response = await api.patch(`/admin/products/${id}/sale-price`, { salePrice });
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to set sale price';
    }
  }
};

export default productService;




















