import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, Trash2, User as UserIcon, Mail, Clock, Search } from 'lucide-react';
import chatService from '../../services/chatService';
import { useAppContext } from '../../context/AppContext';
import './ChatManagement.css';

const ChatManagement = () => {
  const { currentUser } = useAppContext();
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    loadConversations();
  }, []);

  useEffect(() => {
    if (selectedConversation) {
      loadMessages(selectedConversation.id);
    }
  }, [selectedConversation]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadConversations = async () => {
    try {
      const data = await chatService.getAllConversations();
      setConversations(data);
    } catch (error) {
      console.error('Error loading conversations:', error);
    }
  };

  const loadMessages = async (conversationId) => {
    try {
      const data = await chatService.getConversationMessages(conversationId);
      setMessages(data);
      await chatService.markMessagesAsRead(conversationId, 'admin');
      await chatService.markConversationAsRead(conversationId);
      // Reload conversations to update unread status
      loadConversations();
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!messageInput.trim() || !selectedConversation) return;

    try {
      await chatService.sendMessage(
        selectedConversation.id,
        'admin',
        currentUser?.name || 'Admin',
        messageInput
      );
      setMessageInput('');
      await loadMessages(selectedConversation.id);
      await loadConversations();
    } catch (error) {
      alert('❌ Lỗi gửi tin nhắn: ' + error);
    }
  };

  const handleDeleteConversation = async (conversationId, e) => {
    e.stopPropagation();
    if (window.confirm('Bạn có chắc muốn xóa cuộc hội thoại này?')) {
      try {
        await chatService.deleteConversation(conversationId);
        if (selectedConversation?.id === conversationId) {
          setSelectedConversation(null);
          setMessages([]);
        }
        await loadConversations();
        alert('✅ Đã xóa cuộc hội thoại');
      } catch (error) {
        alert('❌ Lỗi: ' + error);
      }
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

  const filteredConversations = conversations.filter(conv =>
    conv.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (conv.subject && conv.subject.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const unreadCount = conversations.filter(c => !c.isRead).length;

  return (
    <div className="chat-management-page">
      <div className="chat-header">
        <h1>💬 Tin Nhắn</h1>
        <div className="chat-stats">
          <span>Tổng: <strong>{conversations.length}</strong></span>
          <span className="unread-badge">Chưa đọc: <strong>{unreadCount}</strong></span>
        </div>
      </div>

      <div className="chat-container">
        {/* Conversations List */}
        <div className="conversations-sidebar">
          <div className="sidebar-header">
            <h3>Cuộc hội thoại</h3>
          </div>

          <div className="search-conversations">
            <Search size={18} />
            <input
              type="text"
              placeholder="Tìm kiếm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="conversations-list">
            {filteredConversations.length > 0 ? (
              filteredConversations.map(conv => (
                <div
                  key={conv.id}
                  className={`conversation-item ${selectedConversation?.id === conv.id ? 'active' : ''} ${!conv.isRead ? 'unread' : ''}`}
                  onClick={() => setSelectedConversation(conv)}
                >
                  <div className="conv-avatar">
                    {conv.userName.charAt(0).toUpperCase()}
                  </div>
                  <div className="conv-info">
                    <div className="conv-header">
                      <span className="conv-name">{conv.userName}</span>
                      <span className="conv-time">{formatTime(conv.lastMessageAt || conv.createdAt)}</span>
                    </div>
                    <div className="conv-preview">
                      {conv.lastSender === 'admin' && <span className="you-label">Bạn: </span>}
                      {conv.lastMessagePreview || conv.subject || 'Bắt đầu cuộc hội thoại...'}
                    </div>
                  </div>
                  {!conv.isRead && <div className="unread-dot"></div>}
                  <button
                    className="delete-conv-btn"
                    onClick={(e) => handleDeleteConversation(conv.id, e)}
                    title="Xóa cuộc hội thoại"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            ) : (
              <div className="no-conversations">
                <MessageSquare size={48} />
                <p>Chưa có cuộc hội thoại nào</p>
              </div>
            )}
          </div>
        </div>

        {/* Chat Window */}
        <div className="chat-window">
          {selectedConversation ? (
            <>
              <div className="chat-window-header">
                <div className="chat-user-info">
                  <div className="chat-avatar-large">
                    {selectedConversation.userName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3>{selectedConversation.userName}</h3>
                    <div className="user-contact-info">
                      <span><Mail size={14} /> {selectedConversation.userEmail}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="chat-messages">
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
                      <div className={`message-bubble ${message.senderType === 'admin' ? 'admin' : 'user'}`}>
                        <div className="message-content">
                          <p>{message.content}</p>
                        </div>
                        <div className="message-meta">
                          <span className="message-sender">{message.senderName}</span>
                          <span className="message-time">{formatTime(message.createdAt)}</span>
                        </div>
                      </div>
                    </React.Fragment>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              <form className="chat-input-form" onSubmit={handleSendMessage}>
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
          ) : (
            <div className="no-chat-selected">
              <MessageSquare size={80} />
              <h3>Chọn một cuộc hội thoại</h3>
              <p>Chọn cuộc hội thoại bên trái để bắt đầu chat</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatManagement;




