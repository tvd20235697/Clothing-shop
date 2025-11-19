import api from './api';

const userService = {
  // Admin: Get all users
  getAllUsers: async () => {
    try {
      const response = await api.get('/admin/users');
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch users';
    }
  },

  // Admin: Delete user
  deleteUser: async (id) => {
    try {
      await api.delete(`/admin/users/${id}`);
    } catch (error) {
      throw error.response?.data?.error || 'Failed to delete user';
    }
  }
};

export default userService;




















