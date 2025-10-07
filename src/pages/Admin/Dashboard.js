import React from 'react';
import { Link } from 'react-router-dom';
import { Package, ShoppingCart, DollarSign, TrendingUp, Users, Mail } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import './Dashboard.css';

const Dashboard = () => {
  const { products, orders, users, getUnreadMessagesCount, contactMessages } = useAppContext();

  const totalProducts = products.length;
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const pendingOrders = orders.filter(order => order.status === 'Đang xử lý').length;
  const totalUsers = users.length;
  const unreadMessages = getUnreadMessagesCount();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const recentOrders = orders.slice(-5).reverse();

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard Admin</h1>
        <p>Chào mừng bạn đến với trang quản trị</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#667eea' }}>
            <Package size={32} />
          </div>
          <div className="stat-info">
            <h3>Tổng sản phẩm</h3>
            <p className="stat-value">{totalProducts}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#f39c12' }}>
            <ShoppingCart size={32} />
          </div>
          <div className="stat-info">
            <h3>Đơn hàng</h3>
            <p className="stat-value">{totalOrders}</p>
            <span className="stat-badge">{pendingOrders} đang xử lý</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#27ae60' }}>
            <DollarSign size={32} />
          </div>
          <div className="stat-info">
            <h3>Doanh thu</h3>
            <p className="stat-value">{formatPrice(totalRevenue)}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#e74c3c' }}>
            <TrendingUp size={32} />
          </div>
          <div className="stat-info">
            <h3>Trung bình đơn</h3>
            <p className="stat-value">
              {totalOrders > 0 ? formatPrice(totalRevenue / totalOrders) : formatPrice(0)}
            </p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#9b59b6' }}>
            <Users size={32} />
          </div>
          <div className="stat-info">
            <h3>Người dùng</h3>
            <p className="stat-value">{totalUsers}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#3498db' }}>
            <Mail size={32} />
          </div>
          <div className="stat-info">
            <h3>Tin nhắn</h3>
            <p className="stat-value">{contactMessages.length}</p>
            {unreadMessages > 0 && (
              <span className="stat-badge unread">{unreadMessages} chưa đọc</span>
            )}
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="recent-orders">
          <div className="section-header">
            <h2>Đơn hàng gần đây</h2>
            <Link to="/admin/orders" className="view-all-link">Xem tất cả</Link>
          </div>

          {recentOrders.length > 0 ? (
            <div className="orders-table">
              <table>
                <thead>
                  <tr>
                    <th>Mã đơn</th>
                    <th>Khách hàng</th>
                    <th>Tổng tiền</th>
                    <th>Trạng thái</th>
                    <th>Ngày đặt</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map(order => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>
                      <td>{order.name}</td>
                      <td>{formatPrice(order.total)}</td>
                      <td>
                        <span className={`status-badge ${order.status === 'Đang xử lý' ? 'pending' : 'completed'}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>{new Date(order.date).toLocaleDateString('vi-VN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="no-data">Chưa có đơn hàng nào</p>
          )}
        </div>

        <div className="quick-actions">
          <h2>Thao tác nhanh</h2>
          <div className="action-buttons">
            <Link to="/admin/products" className="action-btn">
              <Package size={24} />
              <span>Quản lý sản phẩm</span>
            </Link>
            <Link to="/admin/orders" className="action-btn">
              <ShoppingCart size={24} />
              <span>Quản lý đơn hàng</span>
            </Link>
            <Link to="/admin/users" className="action-btn">
              <Users size={24} />
              <span>Quản lý người dùng</span>
            </Link>
            <Link to="/admin/contacts" className="action-btn">
              <Mail size={24} />
              <span>Tin nhắn liên hệ</span>
              {unreadMessages > 0 && (
                <span className="action-badge">{unreadMessages}</span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

