import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Mail, Trash2, CheckCircle, Clock, Phone, User as UserIcon, Send, MessageSquare, X } from 'lucide-react';
import contactService from '../../services/contactService';
import './ContactMessages.css';

const ContactMessages = () => {
  const { contactMessages, markMessageAsRead, deleteContactMessage, loadContactMessages, currentUser } = useAppContext();
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [replyText, setReplyText] = useState('');

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleSelectMessage = (message) => {
    setSelectedMessage(message);
    if (!message.isRead) {
      markMessageAsRead(message.id);
    }
  };

  const handleDelete = (messageId, e) => {
    e.stopPropagation();
    if (window.confirm('Bạn có chắc muốn xóa tin nhắn này?')) {
      deleteContactMessage(messageId);
      if (selectedMessage?.id === messageId) {
        setSelectedMessage(null);
      }
    }
  };

  const handleOpenReplyModal = () => {
    setReplyText(selectedMessage?.reply || '');
    setShowReplyModal(true);
  };

  const handleSendReply = async () => {
    if (!replyText.trim()) {
      alert('Vui lòng nhập nội dung trả lời');
      return;
    }

    try {
      const replyData = {
        reply: replyText,
        repliedBy: currentUser?.name || 'Admin'
      };
      
      await contactService.replyToMessage(selectedMessage.id, replyData);
      alert('✅ Đã gửi phản hồi thành công!');
      
      // Reload messages
      await loadContactMessages();
      
      // Update selected message
      const updatedMessage = contactMessages.find(msg => msg.id === selectedMessage.id);
      if (updatedMessage) {
        setSelectedMessage(updatedMessage);
      }
      
      setShowReplyModal(false);
      setReplyText('');
    } catch (error) {
      alert('❌ Lỗi: ' + error);
    }
  };

  const unreadMessages = contactMessages.filter(msg => !msg.isRead);
  const readMessages = contactMessages.filter(msg => msg.isRead);

  return (
    <div className="contact-messages-page">
      <div className="messages-header">
        <h1>Tin Nhắn Liên Hệ</h1>
        <div className="messages-stats">
          <span className="stat-item">
            Tổng: <strong>{contactMessages.length}</strong>
          </span>
          <span className="stat-item unread-stat">
            Chưa đọc: <strong>{unreadMessages.length}</strong>
          </span>
        </div>
      </div>

      <div className="messages-container">
        {/* Messages List */}
        <div className="messages-list">
          {contactMessages.length === 0 ? (
            <div className="no-messages">
              <Mail size={60} />
              <h3>Chưa có tin nhắn nào</h3>
              <p>Các tin nhắn từ form liên hệ sẽ hiển thị ở đây</p>
            </div>
          ) : (
            <>
              {unreadMessages.length > 0 && (
                <div className="messages-section">
                  <h3 className="section-title">
                    <Clock size={20} />
                    Chưa đọc ({unreadMessages.length})
                  </h3>
                  {unreadMessages.map(message => (
                    <div
                      key={message.id}
                      className={`message-item ${selectedMessage?.id === message.id ? 'active' : ''} unread`}
                      onClick={() => handleSelectMessage(message)}
                    >
                      <div className="message-item-header">
                        <span className="message-subject">{message.subject}</span>
                        <button
                          className="delete-message-btn"
                          onClick={(e) => handleDelete(message.id, e)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div className="message-from">{message.name}</div>
                      <div className="message-date">{formatDate(message.date)}</div>
                      <span className="unread-indicator">●</span>
                    </div>
                  ))}
                </div>
              )}

              {readMessages.length > 0 && (
                <div className="messages-section">
                  <h3 className="section-title">
                    <CheckCircle size={20} />
                    Đã đọc ({readMessages.length})
                  </h3>
                  {readMessages.map(message => (
                    <div
                      key={message.id}
                      className={`message-item ${selectedMessage?.id === message.id ? 'active' : ''}`}
                      onClick={() => handleSelectMessage(message)}
                    >
                      <div className="message-item-header">
                        <span className="message-subject">{message.subject}</span>
                        <button
                          className="delete-message-btn"
                          onClick={(e) => handleDelete(message.id, e)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div className="message-from">{message.name}</div>
                      <div className="message-date">{formatDate(message.date)}</div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Message Detail */}
        <div className="message-detail">
          {selectedMessage ? (
            <div className="message-detail-content">
              <div className="message-detail-header">
                <h2>{selectedMessage.subject}</h2>
                <span className={`status-badge ${selectedMessage.isRead ? 'read' : 'unread'}`}>
                  {selectedMessage.isRead ? 'Đã đọc' : 'Chưa đọc'}
                </span>
              </div>

              <div className="sender-info">
                <div className="sender-info-item">
                  <UserIcon size={18} />
                  <span>{selectedMessage.name}</span>
                </div>
                <div className="sender-info-item">
                  <Mail size={18} />
                  <span>{selectedMessage.email}</span>
                </div>
                {selectedMessage.phone && (
                  <div className="sender-info-item">
                    <Phone size={18} />
                    <span>{selectedMessage.phone}</span>
                  </div>
                )}
                <div className="sender-info-item">
                  <Clock size={18} />
                  <span>{formatDate(selectedMessage.date)}</span>
                </div>
              </div>

              <div className="message-body">
                <h4>Nội dung:</h4>
                <p>{selectedMessage.message}</p>
              </div>

              {selectedMessage.reply && (
                <div className="admin-reply-section">
                  <div className="reply-header">
                    <MessageSquare size={20} />
                    <h4>Phản hồi của {selectedMessage.repliedBy || 'Admin'}</h4>
                    <span className="reply-date">
                      {selectedMessage.repliedAt && formatDate(selectedMessage.repliedAt)}
                    </span>
                  </div>
                  <div className="reply-content">
                    <p>{selectedMessage.reply}</p>
                  </div>
                </div>
              )}

              <div className="message-actions">
                <button className="reply-btn" onClick={handleOpenReplyModal}>
                  <Send size={18} />
                  {selectedMessage.reply ? 'Sửa phản hồi' : 'Trả lời'}
                </button>
              </div>
            </div>
          ) : (
            <div className="no-message-selected">
              <Mail size={80} />
              <h3>Chọn một tin nhắn để xem chi tiết</h3>
            </div>
          )}
        </div>
      </div>

      {/* Reply Modal */}
      {showReplyModal && (
        <div className="reply-modal-overlay" onClick={() => setShowReplyModal(false)}>
          <div className="reply-modal" onClick={(e) => e.stopPropagation()}>
            <div className="reply-modal-header">
              <h3>Trả lời tin nhắn</h3>
              <button className="modal-close-btn" onClick={() => setShowReplyModal(false)}>
                <X size={24} />
              </button>
            </div>

            <div className="reply-modal-body">
              <div className="original-message-preview">
                <strong>Tin nhắn gốc từ {selectedMessage.name}:</strong>
                <p>"{selectedMessage.message.substring(0, 150)}{selectedMessage.message.length > 150 ? '...' : ''}"</p>
              </div>

              <div className="reply-form-group">
                <label>Nội dung phản hồi:</label>
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Nhập nội dung phản hồi tới khách hàng..."
                  rows="6"
                  autoFocus
                />
              </div>
            </div>

            <div className="reply-modal-footer">
              <button className="cancel-reply-btn" onClick={() => setShowReplyModal(false)}>
                Hủy
              </button>
              <button className="send-reply-btn" onClick={handleSendReply}>
                <Send size={18} />
                Gửi phản hồi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactMessages;
















