import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { UserCircle, Mail, Phone, Calendar } from 'lucide-react';
import './UserProfile.css';

const UserProfile = () => {
  const { currentUser } = useAppContext();

  if (!currentUser) {
    return (
      <div className="profile-container">
        <div className="not-logged-in">
          <h2>Vui lòng đăng nhập để xem thông tin</h2>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            <UserCircle size={80} />
          </div>
          <h1>{currentUser.name}</h1>
          <p className="profile-subtitle">Thông tin tài khoản</p>
        </div>

        <div className="profile-content">
          <div className="profile-info-grid">
            <div className="profile-info-item">
              <div className="info-icon">
                <UserCircle size={20} />
              </div>
              <div className="info-content">
                <label>Họ và tên</label>
                <p>{currentUser.name}</p>
              </div>
            </div>

            <div className="profile-info-item">
              <div className="info-icon">
                <Mail size={20} />
              </div>
              <div className="info-content">
                <label>Email</label>
                <p>{currentUser.email}</p>
              </div>
            </div>

            {currentUser.phone && (
              <div className="profile-info-item">
                <div className="info-icon">
                  <Phone size={20} />
                </div>
                <div className="info-content">
                  <label>Số điện thoại</label>
                  <p>{currentUser.phone}</p>
                </div>
              </div>
            )}

            {currentUser.createdAt && (
              <div className="profile-info-item">
                <div className="info-icon">
                  <Calendar size={20} />
                </div>
                <div className="info-content">
                  <label>Ngày tham gia</label>
                  <p>{formatDate(currentUser.createdAt)}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;





















