import api from './api';

const chatbotService = {
  // Send message to chatbot
  sendMessage: async (message) => {
    try {
      const response = await api.post('/chatbot/message', { message });
      return response.data.response;
    } catch (error) {
      console.error('Chatbot error:', error);
      // Fallback to local response if API fails
      return 'Xin lỗi, tôi đang gặp sự cố. Vui lòng thử lại sau hoặc liên hệ hotline: 0969272243';
    }
  },

  // Get quick suggestions
  getSuggestions: async () => {
    try {
      const response = await api.get('/chatbot/suggestions');
      return response.data.suggestions;
    } catch (error) {
      console.error('Get suggestions error:', error);
      return [
        'Có khuyến mãi gì không?',
        'Chính sách giao hàng?',
        'Làm sao để đổi trả?',
        'Liên hệ hotline'
      ];
    }
  }
};

export default chatbotService;


