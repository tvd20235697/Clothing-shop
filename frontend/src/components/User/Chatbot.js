import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import chatbotService from '../../services/chatbotService';
import './Chatbot.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Xin chào! Tôi là trợ lý ảo của Fashion Store. Tôi có thể giúp gì cho bạn?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();

    if (message.includes('giá') || message.includes('bao nhiêu')) {
      return 'Sản phẩm của chúng tôi có giá từ 129,000đ đến 550,000đ. Bạn có thể xem chi tiết tại trang Sản Phẩm.';
    }
    
    if (message.includes('ship') || message.includes('giao hàng')) {
      return 'Chúng tôi hỗ trợ giao hàng toàn quốc. Miễn phí ship cho đơn từ 500,000đ.';
    }
    
    if (message.includes('khuyến mãi') || message.includes('giảm giá')) {
      return 'Hiện tại có nhiều khuyến mãi hấp dẫn! Mã WELCOME2024 giảm 10%.';
    }
    
    return 'Cảm ơn bạn đã nhắn tin. Tôi sẽ hỗ trợ bạn ngay!';
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    
    if (!inputMessage.trim()) return;

    const userMsg = inputMessage;
    const userMessage = {
      id: Date.now(),
      text: userMsg,
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');

    try {
      const response = await chatbotService.sendMessage(userMsg);
      setTimeout(() => {
        const botMessage = {
          id: Date.now() + 1,
          text: response,
          sender: 'bot',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
      }, 500);
    } catch (error) {
      setTimeout(() => {
        const botMessage = {
          id: Date.now() + 1,
          text: getBotResponse(userMsg),
          sender: 'bot',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
      }, 500);
    }
  };

  const quickQuestions = [
    'Có khuyến mãi gì không?',
    'Chính sách giao hàng?',
    'Sản phẩm nào bán chạy?',
  ];

  const handleQuickQuestion = (question) => {
    setInputMessage(question);
    setTimeout(() => {
      const event = { preventDefault: () => {} };
      handleSendMessage(event);
    }, 100);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {!isOpen && (
        <button className="chatbot-toggle-btn" onClick={() => setIsOpen(true)}>
          <MessageCircle size={28} />
          <span className="chat-badge">Chat</span>
        </button>
      )}

      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="bot-info">
              <div className="bot-avatar">
                <Bot size={24} />
              </div>
              <div>
                <h3>Fashion Store Bot</h3>
                <span className="bot-status">
                  <span className="online-dot"></span>
                  Đang hoạt động
                </span>
              </div>
            </div>
            <button className="close-chat-btn" onClick={() => setIsOpen(false)}>
              <X size={24} />
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((message) => (
              <div key={message.id} className={`msg-row ${message.sender}`}>
                <div className="msg-avatar">
                  {message.sender === 'bot' ? <Bot size={18} /> : <User size={18} />}
                </div>
                <div className="msg-bubble">
                  <p>{message.text}</p>
                  <span className="msg-time">{formatTime(message.timestamp)}</span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {messages.length <= 1 && (
            <div className="quick-questions">
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  className="quick-question-btn"
                  onClick={() => handleQuickQuestion(question)}
                >
                  {question}
                </button>
              ))}
            </div>
          )}

          <form className="chatbot-input-form" onSubmit={handleSendMessage}>
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Nhập tin nhắn..."
              className="chat-input"
            />
            <button type="submit" className="send-btn" disabled={!inputMessage.trim()}>
              <Send size={20} />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default Chatbot;
