import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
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

    // Keyword matching for responses
    if (message.includes('giá') || message.includes('bao nhiêu')) {
      return 'Sản phẩm của chúng tôi có giá từ 129,000đ đến 550,000đ. Bạn có thể xem chi tiết tại trang Sản Phẩm. Có sản phẩm nào bạn quan tâm không?';
    }
    
    if (message.includes('ship') || message.includes('giao hàng') || message.includes('vận chuyển')) {
      return 'Chúng tôi hỗ trợ giao hàng toàn quốc. Miễn phí ship cho đơn hàng từ 500,000đ. Thời gian giao hàng từ 2-5 ngày làm việc.';
    }
    
    if (message.includes('khuyến mãi') || message.includes('giảm giá') || message.includes('sale') || message.includes('mã')) {
      return 'Hiện tại chúng tôi có nhiều chương trình khuyến mãi hấp dẫn! Mã WELCOME2024 giảm 10% và FLASH50K giảm 50,000đ. Xem thêm tại trang Khuyến Mãi nhé!';
    }
    
    if (message.includes('size') || message.includes('cỡ')) {
      return 'Sản phẩm của chúng tôi có đa dạng size: Áo có S, M, L, XL, XXL. Quần có size 28-34. Bạn có thể chọn size khi xem chi tiết sản phẩm.';
    }
    
    if (message.includes('đổi trả') || message.includes('hoàn trả')) {
      return 'Chúng tôi hỗ trợ đổi trả trong vòng 7 ngày nếu sản phẩm còn nguyên tem mác và chưa qua sử dụng. Bạn có thể liên hệ qua số 0969272243 để được hỗ trợ.';
    }
    
    if (message.includes('thanh toán') || message.includes('payment')) {
      return 'Chúng tôi chấp nhận thanh toán khi nhận hàng (COD). Bạn kiểm tra sản phẩm trước khi thanh toán nhé!';
    }
    
    if (message.includes('liên hệ') || message.includes('hotline') || message.includes('sdt')) {
      return 'Bạn có thể liên hệ với chúng tôi qua:\n📞 Điện thoại: 0969272243\n💬 Zalo: 0969272243\n📧 Email: tranvanduy2k5gtc@gmail.com\n📍 Địa chỉ: Đại học Bách Khoa Hà Nội';
    }
    
    if (message.includes('đăng ký') || message.includes('tài khoản')) {
      return 'Bạn có thể đăng ký tài khoản miễn phí tại trang Đăng Ký để nhận nhiều ưu đãi hấp dẫn và theo dõi đơn hàng dễ dàng!';
    }
    
    if (message.includes('sản phẩm') || message.includes('quần áo')) {
      return 'Chúng tôi có nhiều loại sản phẩm: Áo Nam, Quần Nam, Áo Nữ, Váy Nữ. Tất cả đều là hàng chất lượng cao. Bạn muốn xem loại sản phẩm nào?';
    }

    if (message.includes('cảm ơn') || message.includes('thank')) {
      return 'Rất vui được hỗ trợ bạn! Chúc bạn mua sắm vui vẻ! 😊';
    }

    if (message.includes('chào') || message.includes('hello') || message.includes('hi')) {
      return 'Xin chào! Tôi có thể giúp bạn tìm hiểu về sản phẩm, khuyến mãi, giao hàng hoặc bất kỳ thông tin nào. Bạn cần hỗ trợ gì?';
    }

    // Default response
    return 'Tôi chưa hiểu rõ câu hỏi của bạn. Bạn có thể hỏi về:\n• Giá sản phẩm\n• Khuyến mãi\n• Giao hàng\n• Size\n• Đổi trả\n• Liên hệ\n\nHoặc gọi hotline: 0969272243 để được hỗ trợ trực tiếp!';
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');

    // Simulate bot typing and response
    setTimeout(() => {
      const botMessage = {
        id: Date.now() + 1,
        text: getBotResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('vi-VN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const quickQuestions = [
    'Có khuyến mãi gì không?',
    'Chính sách giao hàng?',
    'Làm sao để đổi trả?',
    'Liên hệ hotline'
  ];

  const handleQuickQuestion = (question) => {
    setInputMessage(question);
    // Auto send after a small delay
    setTimeout(() => {
      const event = { preventDefault: () => {} };
      handleSendMessage(event);
    }, 100);
  };

  return (
    <>
      {/* Chatbot Button */}
      {!isOpen && (
        <button className="chatbot-toggle-btn" onClick={() => setIsOpen(true)}>
          <MessageCircle size={28} />
          <span className="chat-badge">Chat</span>
        </button>
      )}

      {/* Chatbot Window */}
      {isOpen && (
        <div className="chatbot-window">
          {/* Header */}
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

          {/* Messages */}
          <div className="chatbot-messages">
            {messages.map((message) => (
              <div 
                key={message.id} 
                className={`message-bubble ${message.sender}`}
              >
                {message.sender === 'bot' && (
                  <div className="message-avatar bot">
                    <Bot size={18} />
                  </div>
                )}
                <div className="message-content">
                  <p>{message.text}</p>
                  <span className="message-time">{formatTime(message.timestamp)}</span>
                </div>
                {message.sender === 'user' && (
                  <div className="message-avatar user">
                    <User size={18} />
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length <= 2 && (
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

          {/* Input */}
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

