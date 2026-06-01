import React from 'react';
import { UserCircle, Mail, Shield, Calendar, Phone } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import './AdminProfile.css';

const AdminProfile = () => {
  const { currentUser } = useAppContext();

  // Nếu chưa có currentUser, hiển thị loading
  if (!currentUser) {
    return (
      <div className="admin-profile-container">
        <div className="admin-profile-card">
          <p>Đang tải thông tin...</p>
        </div>
      </div>
    );
  }

  // Format ngày tạo tài khoản
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="admin-profile-container">
      <div className="admin-profile-card">
        <div className="admin-profile-header">
          <div className="admin-profile-avatar">
            <Shield size={80} />
          </div>
          <h1>{currentUser.name || 'Admin'}</h1>
          <p className="admin-profile-subtitle">Quản trị viên hệ thống</p>
        </div>

        <div className="admin-profile-content">
          <div className="admin-profile-info-grid">
            <div className="admin-profile-info-item">
              <div className="admin-info-icon">
                <Shield size={20} />
              </div>
              <div className="admin-info-content">
                <label>ID Admin</label>
                <p>#{currentUser.id || 'N/A'}</p>
              </div>
            </div>

            <div className="admin-profile-info-item">
              <div className="admin-info-icon">
                <UserCircle size={20} />
              </div>
              <div className="admin-info-content">
                <label>Họ tên</label>
                <p>{currentUser.name || 'N/A'}</p>
              </div>
            </div>

            <div className="admin-profile-info-item">
              <div className="admin-info-icon">
                <Mail size={20} />
              </div>
              <div className="admin-info-content">
                <label>Email</label>
                <p>{currentUser.email || 'N/A'}</p>
              </div>
            </div>

            <div className="admin-profile-info-item">
              <div className="admin-info-icon">
                <Phone size={20} />
              </div>
              <div className="admin-info-content">
                <label>Số điện thoại</label>
                <p>{currentUser.phone || 'Chưa cập nhật'}</p>
              </div>
            </div>

            <div className="admin-profile-info-item">
              <div className="admin-info-icon">
                <Shield size={20} />
              </div>
              <div className="admin-info-content">
                <label>Vai trò</label>
                <p>{currentUser.role === 'ADMIN' ? 'Quản trị viên' : currentUser.role}</p>
              </div>
            </div>

            <div className="admin-profile-info-item">
              <div className="admin-info-icon">
                <Calendar size={20} />
              </div>
              <div className="admin-info-content">
                <label>Ngày tạo tài khoản</label>
                <p>{formatDate(currentUser.createdAt)}</p>
              </div>
            </div>

            <div className="admin-profile-info-item">
              <div className="admin-info-icon">
                <Calendar size={20} />
              </div>
              <div className="admin-info-content">
                <label>Trạng thái</label>
                <p className={currentUser.isActive ? 'status-active' : 'status-inactive'}>
                  {currentUser.isActive !== false ? 'Đang hoạt động' : 'Tạm khóa'}
                </p>
              </div>
            </div>
          </div>

          <div className="admin-permissions">
            <h3>Quyền hạn</h3>
            <div className="permissions-grid">
              <div className="permission-item">
                <span className="permission-badge">✓</span>
                <span>Quản lý sản phẩm</span>
              </div>
              <div className="permission-item">
                <span className="permission-badge">✓</span>
                <span>Quản lý đơn hàng</span>
              </div>
              <div className="permission-item">
                <span className="permission-badge">✓</span>
                <span>Quản lý người dùng</span>
              </div>
              <div className="permission-item">
                <span className="permission-badge">✓</span>
                <span>Xem thống kê</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;













