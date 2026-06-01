import React, { useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Package, Calendar, CreditCard, MapPin, ShoppingBag } from 'lucide-react';
import './OrderHistory.css';

const OrderHistory = () => {
  const { currentUser, orders, loadUserData } = useAppContext();

  // Reload orders when component mounts
  useEffect(() => {
    if (currentUser && currentUser.role !== 'ADMIN') {
      loadUserData();
    }
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className="order-history-container">
        <div className="not-logged-in">
          <h2>Vui lòng đăng nhập để xem lịch sử đơn hàng</h2>
        </div>
      </div>
    );
  }

  // Ensure orders is array and filter for current user
  const ordersList = Array.isArray(orders) ? orders : [];
  const userOrders = ordersList.filter(order => order.userId === currentUser?.id);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Đang xử lý':
        return 'status-processing';
      case 'Đã xác nhận':
        return 'status-confirmed';
      case 'Đang giao':
        return 'status-shipping';
      case 'Đã giao':
        return 'status-delivered';
      case 'Đã hủy':
        return 'status-cancelled';
      default:
        return 'status-processing';
    }
  };

  return (
    <div className="order-history-container">
      <div className="order-history-header">
        <h1>Lịch Sử Đơn Hàng</h1>
        <p>Theo dõi tất cả đơn hàng của bạn ({userOrders.length} đơn)</p>
      </div>

      {userOrders.length === 0 ? (
        <div className="no-orders">
          <ShoppingBag size={80} />
          <h2>Chưa có đơn hàng nào</h2>
          <p>Bạn chưa đặt đơn hàng nào. Hãy bắt đầu mua sắm ngay!</p>
        </div>
      ) : (
        <div className="orders-list">
          {userOrders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-id">
                  <Package size={20} />
                  <span>Đơn hàng #{order.id}</span>
                </div>
                <div className={`order-status ${getStatusClass(order.status)}`}>
                  {order.status}
                </div>
              </div>

              <div className="order-info-row">
                <div className="order-info-item">
                  <Calendar size={16} />
                  <span>{formatDate(order.createdAt || order.date)}</span>
                </div>
                <div className="order-info-item">
                  <CreditCard size={16} />
                  <span>{formatPrice(order.total)}</span>
                </div>
              </div>

              {(order.customerName || order.name) && (
                <div className="order-customer-info">
                  <MapPin size={16} />
                  <div>
                    <p className="customer-name">{order.customerName || order.name}</p>
                    <p className="customer-detail">{order.customerPhone || order.phone}</p>
                    <p className="customer-detail">{order.customerAddress || order.address}</p>
                  </div>
                </div>
              )}

              <div className="order-items">
                <h4>Sản phẩm ({(order.items || []).length})</h4>
                <div className="order-items-list">
                  {(order.items || []).map((item, index) => (
                    <div key={index} className="order-item">
                      <img src={item.productImage || item.image} alt={item.productName || item.name} />
                      <div className="order-item-info">
                        <p className="item-name">{item.productName || item.name}</p>
                        {item.selectedSize && (
                          <p className="item-size">Size: {item.selectedSize}</p>
                        )}
                        <p className="item-quantity">Số lượng: {item.quantity}</p>
                      </div>
                      <div className="item-price">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {order.discountCode && (order.discountAmount || order.discount) > 0 && (
                <div className="order-discount-info">
                  <span>Mã giảm giá: <strong>{order.discountCode}</strong></span>
                  <span className="discount-amount">-{formatPrice(order.discountAmount || order.discount)}</span>
                </div>
              )}

              <div className="order-total">
                <span>Tổng cộng:</span>
                <span className="total-price">{formatPrice(order.total)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;


