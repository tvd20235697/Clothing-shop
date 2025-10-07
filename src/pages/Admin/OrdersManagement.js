import React, { useState } from 'react';
import { Eye, X } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import './OrdersManagement.css';

const OrdersManagement = () => {
  const { orders, updateOrderStatus } = useAppContext();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filterStatus, setFilterStatus] = useState('Tất cả');

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleStatusChange = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
  };

  const filteredOrders = filterStatus === 'Tất cả'
    ? orders
    : orders.filter(order => order.status === filterStatus);

  const sortedOrders = [...filteredOrders].sort((a, b) => 
    new Date(b.date) - new Date(a.date)
  );

  return (
    <div className="orders-management">
      <div className="management-header">
        <div>
          <h1>Quản Lý Đơn Hàng</h1>
          <p>Theo dõi và xử lý đơn hàng</p>
        </div>
      </div>

      <div className="orders-stats">
        <div className="stat-item">
          <span className="stat-label">Tổng đơn hàng:</span>
          <span className="stat-value">{orders.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Đang xử lý:</span>
          <span className="stat-value">
            {orders.filter(o => o.status === 'Đang xử lý').length}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Hoàn thành:</span>
          <span className="stat-value">
            {orders.filter(o => o.status === 'Hoàn thành').length}
          </span>
        </div>
      </div>

      <div className="filter-section">
        <label>Lọc theo trạng thái:</label>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="status-filter"
        >
          <option value="Tất cả">Tất cả</option>
          <option value="Đang xử lý">Đang xử lý</option>
          <option value="Đang giao">Đang giao</option>
          <option value="Hoàn thành">Hoàn thành</option>
          <option value="Đã hủy">Đã hủy</option>
        </select>
      </div>

      {sortedOrders.length > 0 ? (
        <div className="orders-table-container">
          <table className="orders-table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Khách hàng</th>
                <th>Số điện thoại</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
                <th>Ngày đặt</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {sortedOrders.map(order => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.name}</td>
                  <td>{order.phone}</td>
                  <td>{formatPrice(order.total)}</td>
                  <td>
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className={`status-select ${order.status.replace(' ', '-').toLowerCase()}`}
                    >
                      <option value="Đang xử lý">Đang xử lý</option>
                      <option value="Đang giao">Đang giao</option>
                      <option value="Hoàn thành">Hoàn thành</option>
                      <option value="Đã hủy">Đã hủy</option>
                    </select>
                  </td>
                  <td>{new Date(order.date).toLocaleString('vi-VN')}</td>
                  <td>
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="view-btn"
                      title="Xem chi tiết"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="no-orders">
          <p>Không có đơn hàng nào</p>
        </div>
      )}

      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Chi tiết đơn hàng #{selectedOrder.id}</h2>
              <button onClick={() => setSelectedOrder(null)} className="close-btn">
                <X size={24} />
              </button>
            </div>

            <div className="order-details">
              <div className="detail-section">
                <h3>Thông tin khách hàng</h3>
                <div className="detail-row">
                  <span className="detail-label">Họ tên:</span>
                  <span>{selectedOrder.name}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Số điện thoại:</span>
                  <span>{selectedOrder.phone}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Địa chỉ:</span>
                  <span>{selectedOrder.address}</span>
                </div>
                {selectedOrder.note && (
                  <div className="detail-row">
                    <span className="detail-label">Ghi chú:</span>
                    <span>{selectedOrder.note}</span>
                  </div>
                )}
              </div>

              <div className="detail-section">
                <h3>Sản phẩm</h3>
                <div className="order-items">
                  {selectedOrder.items.map(item => (
                    <div key={item.id} className="order-item">
                      <img src={item.image} alt={item.name} />
                      <div className="item-info">
                        <h4>{item.name}</h4>
                        <p>Số lượng: {item.quantity}</p>
                        <p className="item-price">{formatPrice(item.price * item.quantity)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="detail-section">
                <h3>Tổng kết</h3>
                <div className="detail-row">
                  <span className="detail-label">Tổng tiền:</span>
                  <span className="total-price">{formatPrice(selectedOrder.total)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Trạng thái:</span>
                  <span className={`status-badge ${selectedOrder.status.replace(' ', '-').toLowerCase()}`}>
                    {selectedOrder.status}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Ngày đặt:</span>
                  <span>{new Date(selectedOrder.date).toLocaleString('vi-VN')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersManagement;


