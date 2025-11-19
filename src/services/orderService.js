import api from './api';

const orderService = {
  // Create new order
  createOrder: async (orderData) => {
    try {
      const response = await api.post('/orders', orderData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to create order';
    }
  },

  // Get my orders
  getMyOrders: async () => {
    try {
      const response = await api.get('/orders/my-orders');
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch orders';
    }
  },

  // Admin: Get all orders
  getAllOrders: async () => {
    try {
      const response = await api.get('/admin/orders');
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch orders';
    }
  },

  // Admin: Update order status
  updateOrderStatus: async (id, status) => {
    try {
      console.log('Updating order:', id, 'to status:', status);
      const response = await api.patch(`/admin/orders/${id}/status`, { status });
      console.log('Update response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Update order status API error:', error);
      console.error('Error response:', error.response);
      console.error('Error data:', error.response?.data);
      throw error.response?.data?.error || error.message || 'Failed to update order status';
    }
  }
};

export default orderService;









