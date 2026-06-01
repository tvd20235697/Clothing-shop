import api from './api';

const chatService = {
  // User: Get or create conversation
  getOrCreateConversation: async (userId, userName, userEmail, subject) => {
    try {
      const response = await api.post('/chat/conversation', {
        userId,
        userName,
        userEmail,
        subject
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to create conversation';
    }
  },

  // User: Get my conversation
  getMyConversation: async (userId) => {
    try {
      const response = await api.get(`/chat/conversation/user/${userId}`);
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        return null;
      }
      throw error.response?.data?.error || 'Failed to fetch conversation';
    }
  },

  // Send message
  sendMessage: async (conversationId, senderType, senderName, content) => {
    try {
      const response = await api.post('/chat/message', {
        conversationId,
        senderType,
        senderName,
        content
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to send message';
    }
  },

  // Get messages in conversation
  getMessages: async (conversationId) => {
    try {
      const response = await api.get(`/chat/conversation/${conversationId}/messages`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch messages';
    }
  },

  // Mark messages as read
  markMessagesAsRead: async (conversationId, readerType) => {
    try {
      await api.post(`/chat/conversation/${conversationId}/read`, {
        readerType
      });
    } catch (error) {
      throw error.response?.data?.error || 'Failed to mark as read';
    }
  },

  // Admin: Get all conversations
  getAllConversations: async () => {
    try {
      const response = await api.get('/admin/conversations');
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch conversations';
    }
  },

  // Admin: Get conversation messages
  getConversationMessages: async (conversationId) => {
    try {
      const response = await api.get(`/admin/conversations/${conversationId}/messages`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch messages';
    }
  },

  // Admin: Mark conversation as read
  markConversationAsRead: async (conversationId) => {
    try {
      const response = await api.post(`/admin/conversations/${conversationId}/mark-read`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to mark as read';
    }
  },

  // Admin: Delete conversation
  deleteConversation: async (conversationId) => {
    try {
      await api.delete(`/admin/conversations/${conversationId}`);
    } catch (error) {
      throw error.response?.data?.error || 'Failed to delete conversation';
    }
  },

  // Admin: Get unread count
  getUnreadCount: async () => {
    try {
      const response = await api.get('/admin/conversations/unread-count');
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch unread count';
    }
  }
};

export default chatService;




