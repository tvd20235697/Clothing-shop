import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, MessageCircle } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import './Contact.css';

const Contact = () => {
  const { submitContactMessage } = useAppContext();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    submitContactMessage(formData);
    
    alert('✅ Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="contact-page">
      <div className="contact-header">
        <h1>Liên Hệ Với Chúng Tôi</h1>
        <p>Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn</p>
      </div>

      <div className="contact-container">
        {/* Contact Information */}
        <div className="contact-info-section">
          <h2>Thông Tin Liên Hệ</h2>
          
          <div className="contact-info-cards">
            <div className="contact-info-card">
              <div className="contact-icon">
                <MapPin size={28} />
              </div>
              <div className="contact-details">
                <h3>Địa chỉ</h3>
                <p>Đại học Bách Khoa Hà Nội</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon">
                <Phone size={28} />
              </div>
              <div className="contact-details">
                <h3>Số điện thoại</h3>
                <p>0969272243</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon">
                <MessageCircle size={28} />
              </div>
              <div className="contact-details">
                <h3>Zalo</h3>
                <p>0969272243</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon">
                <Mail size={28} />
              </div>
              <div className="contact-details">
                <h3>Email</h3>
                <p>tranvanduy2k5gtc@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="map-container">
            <iframe
              title="Đại học Bách Khoa Hà Nội"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.863981044331!2d105.84117731533302!3d21.03649209282896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab86cece9ac5%3A0x5438770e14b14627!2zxJDhuqFpIGjhu41jIELDoWNoIEtob2EgSMOgIE7hu5lp!5e0!3m2!1svi!2s!4v1234567890123!5m2!1svi!2s"
              width="100%"
              height="350"
              style={{ border: 0, borderRadius: '12px' }}
              allowFullScreen=""
              loading="lazy"
            />
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-section">
          <h2>Gửi Tin Nhắn</h2>
          <p className="form-description">Để lại thông tin, chúng tôi sẽ liên hệ lại sớm nhất</p>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Họ và tên *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Nguyễn Văn A"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Số điện thoại</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="0123456789"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Tiêu đề *</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Chủ đề liên hệ"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Nội dung *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Nhập nội dung tin nhắn của bạn..."
                rows="6"
                required
              />
            </div>

            <button type="submit" className="submit-contact-btn">
              <Send size={20} />
              Gửi tin nhắn
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;

