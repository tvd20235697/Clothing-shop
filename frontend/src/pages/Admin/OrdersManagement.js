import React, { useState } from 'react';
import { Eye, X } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import './OrdersManagement.css';

const OrdersManagement = () => {
  const { orders, updateOrderStatus } = useAppContext();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filterStatus, setFilterStatus] = useState('Tất cả');

  // Ensure orders is array
  const ordersList = Array.isArray(orders) ? orders : [];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleStatusChange = async (orderId, newStatus) => {
    console.log('handleStatusChange called:', { orderId, newStatus });
    
    if (!orderId || !newStatus) {
      alert('❌ Thiếu thông tin order ID hoặc status');
      return;
    }

    try {
      console.log('Calling updateOrderStatus...');
      const result = await updateOrderStatus(orderId, newStatus);
      console.log('Update result:', result);
      
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder({ ...selectedOrder, status: newStatus });
      }
      
      alert('✅ Cập nhật trạng thái thành công!');
    } catch (error) {
      console.error('handleStatusChange error:', error);
      const errorMessage = error?.message || error?.toString() || 'Unknown error';
      alert('❌ Lỗi cập nhật trạng thái: ' + errorMessage);
    }
  };

  const filteredOrders = filterStatus === 'Tất cả'
    ? ordersList
    : ordersList.filter(order => order.status === filterStatus);

  const sortedOrders = [...filteredOrders].sort((a, b) => 
    new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date)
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
          <span className="stat-value">{ordersList.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Đang xử lý:</span>
          <span className="stat-value">
            {ordersList.filter(o => o.status === 'Đang xử lý').length}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Hoàn thành:</span>
          <span className="stat-value">
            {ordersList.filter(o => o.status === 'Đã giao hàng' || o.status === 'Hoàn thành').length}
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
                  <td>{order.customerName || order.name}</td>
                  <td>{order.customerPhone || order.phone}</td>
                  <td>{formatPrice(order.total || 0)}</td>
                  <td>
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className={`status-select ${(order.status || '').replace(/ /g, '-').toLowerCase()}`}
                    >
                      <option value="Đang xử lý">Đang xử lý</option>
                      <option value="Đã xác nhận">Đã xác nhận</option>
                      <option value="Đang giao">Đang giao</option>
                      <option value="Đã giao hàng">Đã giao hàng</option>
                      <option value="Đã hủy">Đã hủy</option>
                    </select>
                  </td>
                  <td>{new Date(order.createdAt || order.date).toLocaleString('vi-VN')}</td>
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
                  <span>{selectedOrder.customerName || selectedOrder.name}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Số điện thoại:</span>
                  <span>{selectedOrder.customerPhone || selectedOrder.phone}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Địa chỉ:</span>
                  <span>{selectedOrder.customerAddress || selectedOrder.address}</span>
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
                  {(selectedOrder.items || []).map((item, index) => (
                    <div key={item.id || index} className="order-item">
                      <img src={item.productImage || item.image} alt={item.productName || item.name} />
                      <div className="item-info">
                        <h4>{item.productName || item.name}</h4>
                        {item.selectedSize && <p>Size: {item.selectedSize}</p>}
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
                  <span className="total-price">{formatPrice(selectedOrder.total || 0)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Trạng thái:</span>
                  <span className={`status-badge ${(selectedOrder.status || '').replace(/ /g, '-').toLowerCase()}`}>
                    {selectedOrder.status}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Ngày đặt:</span>
                  <span>{new Date(selectedOrder.createdAt || selectedOrder.date).toLocaleString('vi-VN')}</span>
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










