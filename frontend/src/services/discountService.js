import api from './api';

const discountService = {
  // Get available discount codes
  getAvailableCodes: async (userId = null) => {
    try {
      const url = userId ? `/discount-codes/public/available?userId=${userId}` : '/discount-codes/public/available';
      const response = await api.get(url);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch discount codes';
    }
  },

  // Validate discount code
  validateCode: async (code, orderTotal, userId = null) => {
    try {
      const response = await api.post('/discount-codes/public/validate', {
        code,
        orderTotal,
        userId
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to validate code';
    }
  },

  // Admin: Get all discount codes
  getAllCodes: async () => {
    try {
      const response = await api.get('/admin/discount-codes');
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch discount codes';
    }
  },

  // Admin: Create discount code
  createCode: async (codeData) => {
    try {
      const response = await api.post('/admin/discount-codes', codeData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to create discount code';
    }
  },

  // Admin: Update discount code
  updateCode: async (id, codeData) => {
    try {
      const response = await api.put(`/admin/discount-codes/${id}`, codeData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to update discount code';
    }
  },

  // Admin: Delete discount code
  deleteCode: async (id) => {
    try {
      await api.delete(`/admin/discount-codes/${id}`);
    } catch (error) {
      throw error.response?.data?.error || 'Failed to delete discount code';
    }
  }
};

export default discountService;




















