import React from 'react';
import { UserCircle, Mail, Shield, Calendar } from 'lucide-react';
import './AdminProfile.css';

const AdminProfile = () => {
  return (
    <div className="admin-profile-container">
      <div className="admin-profile-card">
        <div className="admin-profile-header">
          <div className="admin-profile-avatar">
            <Shield size={80} />
          </div>
          <h1>Admin</h1>
          <p className="admin-profile-subtitle">Quản trị viên hệ thống</p>
        </div>

        <div className="admin-profile-content">
          <div className="admin-profile-info-grid">
            <div className="admin-profile-info-item">
              <div className="admin-info-icon">
                <UserCircle size={20} />
              </div>
              <div className="admin-info-content">
                <label>Vai trò</label>
                <p>Quản trị viên</p>
              </div>
            </div>

            <div className="admin-profile-info-item">
              <div className="admin-info-icon">
                <Mail size={20} />
              </div>
              <div className="admin-info-content">
                <label>Email</label>
                <p>admin@clothing.com</p>
              </div>
            </div>

            <div className="admin-profile-info-item">
              <div className="admin-info-icon">
                <Shield size={20} />
              </div>
              <div className="admin-info-content">
                <label>Quyền truy cập</label>
                <p>Toàn quyền</p>
              </div>
            </div>

            <div className="admin-profile-info-item">
              <div className="admin-info-icon">
                <Calendar size={20} />
              </div>
              <div className="admin-info-content">
                <label>Trạng thái</label>
                <p>Đang hoạt động</p>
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


