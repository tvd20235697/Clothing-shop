import api from './api';

const charityService = {
  async getStatistics() {
    try {
      const response = await api.get('/charity/statistics');
      return response.data;
    } catch (error) {
      console.error('Error fetching charity statistics:', error);
      throw error;
    }
  }
};

export default charityService;



