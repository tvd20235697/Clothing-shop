import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import ProductCard from '../../components/Shared/ProductCard';
import { Tag, Copy, CheckCircle, Gift, Percent } from 'lucide-react';
import './Promotions.css';

const Promotions = () => {
  const { products, discountCodes, currentUser, addToCart } = useAppContext();
  const [copiedCode, setCopiedCode] = useState(null);

  const saleProducts = products.filter(product => product.salePrice);
  const availableCodes = discountCodes.filter(code => 
    code.isActive && 
    (code.forUser === null || code.forUser === currentUser?.id)
  );

  const handleAddToCart = (product) => {
    if (product.sizes && product.sizes.length > 0) {
      // Navigate to product detail if has sizes
      window.location.href = `/products/${product.id}`;
      return;
    }
    addToCart(product);
    alert(`Đã thêm "${product.name}" vào giỏ hàng!`);
  };

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('vi-VN');
  };

  return (
    <div className="promotions-page">
      <div className="promotions-header">
        <h1>🎉 Khuyến Mãi Đặc Biệt</h1>
        <p>Săn sale ngay hôm nay - Giá tốt nhất trong năm!</p>
      </div>

      <div className="promotions-container">
        {/* Discount Codes Section */}
        <section className="discount-codes-section">
          <div className="section-header">
            <Gift size={28} />
            <h2>Mã Giảm Giá</h2>
          </div>
          
          {availableCodes.length > 0 ? (
            <div className="discount-codes-grid">
              {availableCodes.map((code) => (
                <div key={code.id} className="discount-code-card">
                  <div className="code-header">
                    <div className="code-icon">
                      <Percent size={24} />
                    </div>
                    <div className="code-details">
                      <span className="code-value">{code.code}</span>
                      {code.forUser && (
                        <span className="exclusive-badge">Riêng cho bạn</span>
                      )}
                    </div>
                  </div>
                  
                  <p className="code-description">{code.description}</p>
                  
                  <div className="code-info">
                    <span className="info-item">
                      Đơn tối thiểu: <strong>{formatPrice(code.minOrder)}</strong>
                    </span>
                    <span className="info-item">
                      HSD: <strong>{formatDate(code.expiryDate)}</strong>
                    </span>
                  </div>

                  <button 
                    className="copy-code-btn"
                    onClick={() => copyToClipboard(code.code)}
                  >
                    {copiedCode === code.code ? (
                      <>
                        <CheckCircle size={18} />
                        Đã sao chép!
                      </>
                    ) : (
                      <>
                        <Copy size={18} />
                        Sao chép mã
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-codes">
              <p>Hiện tại chưa có mã giảm giá nào</p>
            </div>
          )}
        </section>

        {/* Sale Products Section */}
        <section className="sale-products-section">
          <div className="section-header">
            <Tag size={28} />
            <h2>Sản Phẩm Đang Giảm Giá</h2>
          </div>

          {saleProducts.length > 0 ? (
            <div className="sale-products-grid">
              {saleProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          ) : (
            <div className="no-sales">
              <p>Hiện tại chưa có sản phẩm nào đang giảm giá</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Promotions;

