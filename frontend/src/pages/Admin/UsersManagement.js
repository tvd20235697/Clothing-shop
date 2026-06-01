import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { UserCircle, Mail, Phone, Calendar, Trash2, Search, AlertTriangle } from 'lucide-react';
import './UsersManagement.css';

const UsersManagement = () => {
  const { users, deleteUser } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteClick = (user) => {
    setUserToDelete(user);
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = () => {
    if (userToDelete) {
      deleteUser(userToDelete.id);
      setShowDeleteConfirm(false);
      setUserToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
    setUserToDelete(null);
  };

  return (
    <div className="users-management-container">
      <div className="users-management-header">
        <h1>Quản Lý Người Dùng</h1>
        <p>Quản lý tất cả người dùng trong hệ thống</p>
      </div>

      <div className="users-content">
        <div className="users-actions">
          <div className="search-box-users">
            <Search size={20} />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên hoặc email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="users-stats">
            <span>Tổng số người dùng: <strong>{users.length}</strong></span>
          </div>
        </div>

        {filteredUsers.length === 0 ? (
          <div className="no-users">
            <UserCircle size={80} />
            <h2>Không tìm thấy người dùng</h2>
            <p>Chưa có người dùng nào đăng ký hoặc không khớp với tìm kiếm</p>
          </div>
        ) : (
          <div className="users-grid">
            {filteredUsers.map((user) => (
              <div key={user.id} className="user-card">
                <div className="user-card-header">
                  <div className="user-avatar-circle">
                    <UserCircle size={50} />
                  </div>
                </div>
                
                <div className="user-card-body">
                  <h3>{user.name}</h3>
                  
                  <div className="user-detail-item">
                    <Mail size={16} />
                    <span>{user.email}</span>
                  </div>
                  
                  {user.phone && (
                    <div className="user-detail-item">
                      <Phone size={16} />
                      <span>{user.phone}</span>
                    </div>
                  )}
                  
                  {user.createdAt && (
                    <div className="user-detail-item">
                      <Calendar size={16} />
                      <span>Tham gia: {formatDate(user.createdAt)}</span>
                    </div>
                  )}
                </div>

                <div className="user-card-footer">
                  <span className="user-id">ID: {user.id}</span>
                  <button 
                    className="delete-user-btn"
                    onClick={() => handleDeleteClick(user)}
                    title="Xóa người dùng"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && userToDelete && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-icon warning">
              <AlertTriangle size={48} />
            </div>
            <h2>Xác nhận xóa người dùng</h2>
            <p>Bạn có chắc chắn muốn xóa người dùng <strong>{userToDelete.name}</strong>?</p>
            <p className="modal-warning">Hành động này không thể hoàn tác!</p>
            
            <div className="modal-actions">
              <button className="btn-cancel" onClick={handleCancelDelete}>
                Hủy
              </button>
              <button className="btn-confirm-delete" onClick={handleConfirmDelete}>
                Xóa người dùng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersManagement;

