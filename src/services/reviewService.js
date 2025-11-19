import api from './api';

const reviewService = {
  // Get reviews for a product
  getProductReviews: async (productId) => {
    try {
      const response = await api.get(`/reviews/product/${productId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch reviews';
    }
  },

  // Create review
  createReview: async (reviewData) => {
    try {
      const response = await api.post('/reviews', reviewData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to create review';
    }
  }
};

export default reviewService;




















