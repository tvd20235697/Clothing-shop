import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Fashion Store</h3>
          <p>Thời trang chất lượng cao, phong cách hiện đại dành cho bạn.</p>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link"><Facebook size={20} /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link"><Instagram size={20} /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link"><Twitter size={20} /></a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Liên kết nhanh</h4>
          <ul>
            <li><a href="/">Trang chủ</a></li>
            <li><a href="/products">Sản phẩm</a></li>
            <li><a href="/about">Giới thiệu</a></li>
            <li><a href="/contact">Liên hệ</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Chính sách</h4>
          <ul>
            <li><a href="/return-policy">Chính sách đổi trả</a></li>
            <li><a href="/privacy-policy">Chính sách bảo mật</a></li>
            <li><a href="/terms">Điều khoản sử dụng</a></li>
            <li><a href="/guide">Hướng dẫn mua hàng</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Liên hệ</h4>
          <ul className="contact-info">
            <li>
              <MapPin size={16} />
              <span>Đại học Bách Khoa Hà Nội</span>
            </li>
            <li>
              <Phone size={16} />
              <span>0969272243</span>
            </li>
            <li>
              <Mail size={16} />
              <span>tranvanduy2k5gtc@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 Fashion Store. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

