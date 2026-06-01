import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { ShoppingCart, Star, ArrowLeft } from 'lucide-react';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, addReview, isAdmin } = useAppContext();
  
  const product = products.find(p => p.id === parseInt(id));
  
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewerName, setReviewerName] = useState('');
  const [sizeError, setSizeError] = useState(false);

  if (!product) {
    return (
      <div className="product-detail-container">
        <div className="not-found">
          <h2>Không tìm thấy sản phẩm</h2>
          <button onClick={() => navigate('/products')}>Quay lại danh sách sản phẩm</button>
        </div>
      </div>
    );
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes && product.sizes.length > 0) {
      setSizeError(true);
      alert('⚠️ Vui lòng chọn size trước khi thêm vào giỏ hàng!');
      return;
    }
    
    addToCart({ ...product, selectedSize }, quantity);
    const sizeText = selectedSize ? ` - Size: ${selectedSize}` : '';
    alert(`✅ Đã thêm ${quantity} sản phẩm${sizeText} vào giỏ hàng!`);
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    
    if (!reviewerName.trim() || !reviewText.trim()) {
      alert('Vui lòng điền đầy đủ thông tin đánh giá!');
      return;
    }

    addReview(product.id, {
      rating,
      text: reviewText,
      author: reviewerName,
      date: new Date().toISOString()
    });

    setReviewText('');
    setReviewerName('');
    setRating(5);
    alert('Cảm ơn bạn đã đánh giá!');
  };

  const calculateAverageRating = () => {
    if (!product.reviews || product.reviews.length === 0) return 0;
    const sum = product.reviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / product.reviews.length).toFixed(1);
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        size={16}
        fill={index < rating ? '#ffc107' : 'none'}
        stroke={index < rating ? '#ffc107' : '#ccc'}
      />
    ));
  };

  const renderInteractiveStars = (currentRating, onRatingChange) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        size={24}
        fill={index < currentRating ? '#ffc107' : 'none'}
        stroke={index < currentRating ? '#ffc107' : '#ccc'}
        style={{ cursor: 'pointer' }}
        onClick={() => onRatingChange(index + 1)}
      />
    ));
  };

  return (
    <div className="product-detail-container">
      <button className="back-button" onClick={() => navigate('/products')}>
        <ArrowLeft size={20} />
        <span>Quay lại</span>
      </button>

      <div className="product-detail-content">
        {/* Product Information Section */}
        <div className="product-detail-main">
          <div className="product-image-section">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="product-info-section">
            <span className="product-category-badge">{product.category}</span>
            <h1 className="product-title">{product.name}</h1>
            
            <div className="product-rating-summary">
              <div className="stars">
                {renderStars(Math.round(calculateAverageRating()))}
              </div>
              <span className="rating-text">
                {calculateAverageRating()} ({product.reviews?.length || 0} đánh giá)
              </span>
            </div>

            <div className="product-price-section">
              {product.salePrice ? (
                <div className="price-detail-container">
                  <span className="product-price-original">{formatPrice(product.price)}</span>
                  <span className="product-price-detail sale">{formatPrice(product.salePrice)}</span>
                  <span className="discount-badge-detail">
                    Giảm {Math.round(((product.price - product.salePrice) / product.price) * 100)}%
                  </span>
                </div>
              ) : (
                <span className="product-price-detail">{formatPrice(product.price)}</span>
              )}
            </div>

            <div className="product-description-section">
              <h3>Mô tả sản phẩm</h3>
              <p>{product.description}</p>
            </div>

            {product.sizes && product.sizes.length > 0 && (
              <div className="size-selection">
                <h3>Chọn size <span className="required-mark">*</span></h3>
                <div className="size-options">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className={`size-btn ${selectedSize === size ? 'selected' : ''} ${sizeError && !selectedSize ? 'error' : ''}`}
                      onClick={() => {
                        setSelectedSize(size);
                        setSizeError(false);
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                {sizeError && !selectedSize && (
                  <p className="size-error-message">⚠️ Vui lòng chọn size để tiếp tục</p>
                )}
                {selectedSize && (
                  <p className="size-selected-message">✓ Đã chọn size: <strong>{selectedSize}</strong></p>
                )}
              </div>
            )}

            <div className="quantity-selection">
              <h3>Số lượng</h3>
              <div className="quantity-controls">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  min="1"
                  max={product.stock}
                />
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>
              <span className="stock-info">
                Còn {product.stock} sản phẩm
              </span>
            </div>

            {!isAdmin && (
              <button
                className="add-to-cart-detail-btn"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                <ShoppingCart size={20} />
                <span>{product.stock === 0 ? 'Hết hàng' : 'Thêm vào giỏ hàng'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Reviews Section */}
        {!isAdmin && (
          <div className="reviews-section">
            <h2>Đánh giá sản phẩm</h2>

            {/* Add Review Form */}
            <div className="add-review-form">
              <h3>Viết đánh giá của bạn</h3>
              <form onSubmit={handleSubmitReview}>
                <div className="form-group">
                  <label>Họ tên</label>
                  <input
                    type="text"
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder="Nhập họ tên của bạn"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Đánh giá của bạn</label>
                  <div className="rating-input">
                    {renderInteractiveStars(rating, setRating)}
                  </div>
                </div>

                <div className="form-group">
                  <label>Nhận xét</label>
                  <textarea
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Chia sẻ trải nghiệm của bạn về sản phẩm..."
                    rows="4"
                    required
                  />
                </div>

                <button type="submit" className="submit-review-btn">
                  Gửi đánh giá
                </button>
              </form>
            </div>

            {/* Reviews List */}
            <div className="reviews-list">
              <h3>Lịch sử đánh giá ({product.reviews?.length || 0})</h3>
              
              {product.reviews && product.reviews.length > 0 ? (
                <div className="reviews-container">
                  {product.reviews.map((review, index) => (
                    <div key={index} className="review-item">
                      <div className="review-header">
                        <div className="review-author-info">
                          <span className="review-author">{review.author}</span>
                          <div className="review-rating">
                            {renderStars(review.rating)}
                          </div>
                        </div>
                        <span className="review-date">
                          {new Date(review.date).toLocaleDateString('vi-VN')}
                        </span>
                      </div>
                      <p className="review-text">{review.text}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="no-reviews">Chưa có đánh giá nào. Hãy là người đầu tiên đánh giá sản phẩm này!</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;

