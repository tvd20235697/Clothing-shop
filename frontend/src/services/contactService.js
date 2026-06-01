import api from './api';

const contactService = {
  // Submit contact form
  submitMessage: async (messageData) => {
    try {
      const response = await api.post('/contact', messageData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to submit contact form';
    }
  },

  submitContactForm: async (messageData) => {
    try {
      const response = await api.post('/contact', messageData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to submit contact form';
    }
  },

  // Admin: Get all messages
  getAllMessages: async () => {
    try {
      const response = await api.get('/admin/contacts');
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch messages';
    }
  },

  // Admin: Get unread count
  getUnreadCount: async () => {
    try {
      const response = await api.get('/admin/contacts/unread-count');
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch unread count';
    }
  },

  // Admin: Mark as read
  markAsRead: async (id) => {
    try {
      const response = await api.patch(`/admin/contacts/${id}/read`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to mark as read';
    }
  },

  // Admin: Delete message
  deleteMessage: async (id) => {
    try {
      await api.delete(`/admin/contacts/${id}`);
    } catch (error) {
      throw error.response?.data?.error || 'Failed to delete message';
    }
  },

  // Admin: Reply to message
  replyToMessage: async (id, replyData) => {
    try {
      const response = await api.post(`/admin/contacts/${id}/reply`, replyData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to send reply';
    }
  },

  // User: Get messages by email
  getMessagesByEmail: async (email) => {
    try {
      const response = await api.get(`/contact?email=${email}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch messages';
    }
  }
};

export default contactService;
















