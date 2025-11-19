import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart, isAdmin = false, onEdit, onDelete }) => {
  const navigate = useNavigate();
  
  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleCardClick = (e) => {
    // Don't navigate if clicking on buttons
    if (e.target.closest('button')) return;
    
    if (!isAdmin) {
      navigate(`/products/${product.id}`);
    }
  };

  return (
    <div className="product-card" onClick={handleCardClick} style={{ cursor: isAdmin ? 'default' : 'pointer' }}>
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        {product.salePrice && (
          <span className="promo-badge">🔥 SALE</span>
        )}
        {product.stock < 10 && product.stock > 0 && (
          <span className="stock-badge low">Còn {product.stock}</span>
        )}
        {product.stock === 0 && (
          <span className="stock-badge out">Hết hàng</span>
        )}
      </div>
      
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <div className="price-container">
            {product.salePrice ? (
              <>
                <span className="product-price original-price">{formatPrice(product.price)}</span>
                <span className="product-price sale-price">{formatPrice(product.salePrice)}</span>
                <span className="discount-badge">
                  -{Math.round(((product.price - product.salePrice) / product.price) * 100)}%
                </span>
              </>
            ) : (
              <span className="product-price">{formatPrice(product.price)}</span>
            )}
          </div>
          
          {!isAdmin ? (
            <button
              className="add-to-cart-btn"
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              disabled={product.stock === 0}
            >
              <ShoppingCart size={18} />
              <span>Thêm vào giỏ</span>
            </button>
          ) : (
            <div className="admin-actions">
              <button className="edit-btn" onClick={(e) => {
                e.stopPropagation();
                onEdit(product);
              }}>
                Sửa
              </button>
              <button className="delete-btn" onClick={(e) => {
                e.stopPropagation();
                onDelete(product.id);
              }}>
                Xóa
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

