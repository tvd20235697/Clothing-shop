import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, Tag, CheckCircle, XCircle } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import './Cart.css';

const Cart = () => {
  const { cart, removeFromCart, updateCartQuantity, getCartTotal, createOrder, applyDiscountCode, currentUser } = useAppContext();
  const navigate = useNavigate();
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    address: '',
    note: ''
  });
  const [showCheckout, setShowCheckout] = useState(false);
  const [discountCodeInput, setDiscountCodeInput] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(null);
  const [discountError, setDiscountError] = useState('');

  // Pre-fill customer info if user is logged in
  useEffect(() => {
    if (currentUser) {
      setCustomerInfo(prev => ({
        ...prev,
        name: prev.name || currentUser.name || '',
        phone: prev.phone || currentUser.phone || ''
      }));
    }
  }, [currentUser]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleQuantityChange = (cartItemId, newQuantity) => {
    if (newQuantity >= 1) {
      updateCartQuantity(cartItemId, newQuantity);
    }
  };

  const handleApplyDiscount = async () => {
    if (!discountCodeInput.trim()) {
      setDiscountError('Vui lòng nhập mã giảm giá');
      return;
    }

    const cartTotal = getCartTotal();
    const result = await applyDiscountCode(discountCodeInput, cartTotal, currentUser?.id);

    if (result) {
      setAppliedDiscount(result);
      setDiscountError('');
    } else {
      setDiscountError('Mã không hợp lệ hoặc không đủ điều kiện');
      setAppliedDiscount(null);
    }
  };

  const handleRemoveDiscount = () => {
    setAppliedDiscount(null);
    setDiscountCodeInput('');
    setDiscountError('');
  };

  const calculateFinalTotal = () => {
    const subtotal = getCartTotal();
    const shipping = subtotal >= 500000 ? 0 : 30000;
    const discount = appliedDiscount ? appliedDiscount.discountAmount : 0;
    return subtotal + shipping - discount;
  };

  const handleProceedToCheckout = () => {
    if (!currentUser) {
      const confirmLogin = window.confirm('Bạn cần đăng nhập để đặt hàng. Chuyển đến trang đăng nhập?');
      if (confirmLogin) {
        navigate('/login');
      }
      return;
    }
    setShowCheckout(true);
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    
    if (!currentUser) {
      alert('Vui lòng đăng nhập để đặt hàng!');
      navigate('/login');
      return;
    }

    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address) {
      alert('Vui lòng điền đầy đủ thông tin!');
      return;
    }

    try {
      const orderData = {
        ...customerInfo,
        userId: currentUser.id,
        userEmail: currentUser.email,
        discountCode: appliedDiscount ? appliedDiscount.code : null,
        discountAmount: appliedDiscount ? appliedDiscount.discountAmount : 0
      };

      await createOrder(orderData);
      alert('✅ Đặt hàng thành công! Cảm ơn bạn đã mua hàng.');
      setCustomerInfo({ name: '', phone: '', address: '', note: '' });
      setShowCheckout(false);
      setAppliedDiscount(null);
      setDiscountCodeInput('');
      navigate('/orders');
    } catch (error) {
      alert('❌ Đặt hàng thất bại! Vui lòng thử lại. Lỗi: ' + (error.message || error));
    }
  };

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <ShoppingBag size={80} />
        <h2>Giỏ hàng trống</h2>
        <p>Hãy thêm sản phẩm vào giỏ hàng của bạn</p>
        <Link to="/products" className="continue-shopping">
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1>Giỏ Hàng Của Bạn</h1>

        <div className="cart-content">
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.cartItemId || item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p className="cart-item-category">{item.category}</p>
                  {item.selectedSize && (
                    <p className="cart-item-size">Size: <strong>{item.selectedSize}</strong></p>
                  )}
                  {item.salePrice ? (
                    <div className="cart-price-container">
                      <p className="cart-item-price original">{formatPrice(item.price)}</p>
                      <p className="cart-item-price sale">{formatPrice(item.salePrice)}</p>
                    </div>
                  ) : (
                    <p className="cart-item-price">{formatPrice(item.price)}</p>
                  )}
                </div>

                <div className="cart-item-actions">
                  <div className="quantity-controls">
                    <button
                      onClick={() => handleQuantityChange(item.cartItemId || item.id, item.quantity - 1)}
                      className="quantity-btn"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item.cartItemId || item.id, item.quantity + 1)}
                      className="quantity-btn"
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  <p className="item-total">{formatPrice((item.salePrice || item.price) * item.quantity)}</p>

                  <button
                    onClick={() => removeFromCart(item.cartItemId || item.id)}
                    className="remove-btn"
                    title="Xóa"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Tóm Tắt Đơn Hàng</h2>
            
            <div className="summary-row">
              <span>Tạm tính:</span>
              <span>{formatPrice(getCartTotal())}</span>
            </div>
            
            <div className="summary-row">
              <span>Phí vận chuyển:</span>
              <span>{getCartTotal() >= 500000 ? 'Miễn phí' : formatPrice(30000)}</span>
            </div>

            {/* Discount Code Section */}
            <div className="discount-section">
              <div className="discount-section-header">
                <span className="discount-title">Mã giảm giá</span>
                <Link to="/promotions" className="view-codes-link">
                  Xem mã khuyến mãi
                </Link>
              </div>
              
              <div className="discount-input-group">
                <input
                  type="text"
                  placeholder="Nhập mã giảm giá"
                  value={discountCodeInput}
                  onChange={(e) => {
                    setDiscountCodeInput(e.target.value.toUpperCase());
                    setDiscountError('');
                  }}
                  className={discountError ? 'error' : ''}
                  disabled={appliedDiscount !== null}
                />
                {!appliedDiscount ? (
                  <button 
                    className="apply-discount-btn"
                    onClick={handleApplyDiscount}
                  >
                    <Tag size={18} />
                    Áp dụng
                  </button>
                ) : (
                  <button 
                    className="remove-discount-btn"
                    onClick={handleRemoveDiscount}
                    title="Xóa mã"
                  >
                    <XCircle size={18} />
                  </button>
                )}
              </div>
              
              {discountError && (
                <div className="discount-message error">
                  <XCircle size={16} />
                  {discountError}
                </div>
              )}
              
              {appliedDiscount && (
                <div className="discount-message success">
                  <CheckCircle size={16} />
                  Mã "{appliedDiscount.code}" đã được áp dụng
                </div>
              )}
            </div>

            {appliedDiscount && (
              <div className="summary-row discount">
                <span>Giảm giá ({appliedDiscount.code}):</span>
                <span>-{formatPrice(appliedDiscount.discountAmount)}</span>
              </div>
            )}
            
            <div className="summary-divider"></div>
            
            <div className="summary-row total">
              <span>Tổng cộng:</span>
              <span>{formatPrice(calculateFinalTotal())}</span>
            </div>

            {!showCheckout ? (
              <>
                {!currentUser && (
                  <div className="login-reminder">
                    <p>⚠️ Bạn cần đăng nhập để đặt hàng</p>
                  </div>
                )}
                <button
                  onClick={handleProceedToCheckout}
                  className="checkout-btn"
                >
                  {currentUser ? 'Tiến hành đặt hàng' : 'Đăng nhập để đặt hàng'}
                </button>
              </>
            ) : (
              <form onSubmit={handleCheckout} className="checkout-form">
                <h3>Thông tin giao hàng</h3>
                
                <input
                  type="text"
                  placeholder="Họ và tên *"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                  required
                />
                
                <input
                  type="tel"
                  placeholder="Số điện thoại *"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                  required
                />
                
                <textarea
                  placeholder="Địa chỉ giao hàng *"
                  value={customerInfo.address}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                  required
                  rows="3"
                />
                
                <textarea
                  placeholder="Ghi chú (tùy chọn)"
                  value={customerInfo.note}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, note: e.target.value })}
                  rows="2"
                />

                <div className="checkout-actions">
                  <button type="button" onClick={() => setShowCheckout(false)} className="cancel-btn">
                    Hủy
                  </button>
                  <button type="submit" className="confirm-btn">
                    Xác nhận đặt hàng
                  </button>
                </div>
              </form>
            )}

            <Link to="/products" className="continue-shopping-link">
              ← Tiếp tục mua sắm
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

