import React, { useState, useEffect, useRef } from 'react';
import { Send, MessageSquare, Mail, Phone, MapPin } from 'lucide-react';
import chatService from '../../services/chatService';
import { useAppContext } from '../../context/AppContext';
import './ChatWithAdmin.css';

const ChatWithAdmin = () => {
  const { currentUser } = useAppContext();
  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState('');
  const [subject, setSubject] = useState('');
  const [showWelcome, setShowWelcome] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (currentUser) {
      loadConversation();
    }
  }, [currentUser]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadConversation = async () => {
    if (!currentUser) return;
    
    try {
      const conv = await chatService.getMyConversation(currentUser.id);
      if (conv) {
        setConversation(conv);
        setShowWelcome(false);
        await loadMessages(conv.id);
      }
    } catch (error) {
      console.error('Error loading conversation:', error);
    }
  };

  const loadMessages = async (conversationId) => {
    try {
      const msgs = await chatService.getMessages(conversationId);
      setMessages(msgs);
      await chatService.markMessagesAsRead(conversationId, 'user');
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const handleStartConversation = async (e) => {
    e.preventDefault();
    if (!subject.trim() || !currentUser) return;

    try {
      const conv = await chatService.getOrCreateConversation(
        currentUser.id,
        currentUser.name,
        currentUser.email,
        subject
      );
      setConversation(conv);
      setShowWelcome(false);
      await loadMessages(conv.id);
      setSubject('');
    } catch (error) {
      alert('❌ Lỗi: ' + error);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!messageInput.trim() || !conversation) return;

    try {
      await chatService.sendMessage(
        conversation.id,
        'user',
        currentUser.name,
        messageInput
      );
      setMessageInput('');
      await loadMessages(conversation.id);
    } catch (error) {
      alert('❌ Lỗi gửi tin nhắn: ' + error);
    }
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Hôm nay';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Hôm qua';
    } else {
      return date.toLocaleDateString('vi-VN');
    }
  };

  if (!currentUser) {
    return (
      <div className="chat-page">
        <div className="chat-login-required">
          <MessageSquare size={80} />
          <h2>Vui lòng đăng nhập</h2>
          <p>Bạn cần đăng nhập để chat với chúng tôi</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-page">
      <div className="chat-page-header">
        <h1>💬 Chat với Admin</h1>
        <p>Chúng tôi sẵn sàng hỗ trợ bạn</p>
      </div>

      <div className="chat-page-container">
        {/* Contact Info Sidebar */}
        <div className="contact-info-sidebar">
          <h3>Thông tin liên hệ</h3>
          
          <div className="info-card">
            <div className="info-icon">
              <MapPin size={20} />
            </div>
            <div className="info-details">
              <strong>Địa chỉ</strong>
              <p>Đại học Bách Khoa Hà Nội</p>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <Phone size={20} />
            </div>
            <div className="info-details">
              <strong>Điện thoại</strong>
              <p>0969272243</p>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <Mail size={20} />
            </div>
            <div className="info-details">
              <strong>Email</strong>
              <p>tranvanduy2k5gtc@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="user-chat-window">
          {showWelcome && !conversation ? (
            <div className="welcome-screen">
              <div className="welcome-content">
                <MessageSquare size={64} />
                <h2>Bắt đầu cuộc hội thoại</h2>
                <p>Hãy cho chúng tôi biết bạn cần hỗ trợ gì</p>
                
                <form onSubmit={handleStartConversation} className="start-chat-form">
                  <input
                    type="text"
                    placeholder="Chủ đề (VD: Hỏi về sản phẩm, Đổi trả hàng...)"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                  />
                  <button type="submit">
                    <MessageSquare size={20} />
                    Bắt đầu chat
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <>
              <div className="user-chat-header">
                <div className="admin-info">
                  <div className="admin-avatar">
                    <span>👨‍💼</span>
                  </div>
                  <div>
                    <h3>Fashion Store Support</h3>
                    <span className="online-status">Online - Sẵn sàng hỗ trợ</span>
                  </div>
                </div>
              </div>

              <div className="user-chat-messages">
                {messages.map((message, index) => {
                  const showDate = index === 0 || 
                    new Date(messages[index - 1].createdAt).toDateString() !== new Date(message.createdAt).toDateString();
                  
                  return (
                    <React.Fragment key={message.id}>
                      {showDate && (
                        <div className="date-divider">
                          <span>{formatDate(message.createdAt)}</span>
                        </div>
                      )}
                      <div className={`user-message-bubble ${message.senderType === 'admin' ? 'admin' : 'user'}`}>
                        <div className="user-message-content">
                          <p>{message.content}</p>
                        </div>
                        <div className="user-message-time">
                          {formatTime(message.createdAt)}
                        </div>
                      </div>
                    </React.Fragment>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              <form className="user-chat-input-form" onSubmit={handleSendMessage}>
                <input
                  type="text"
                  placeholder="Nhập tin nhắn..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                />
                <button type="submit" disabled={!messageInput.trim()}>
                  <Send size={20} />
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatWithAdmin;


