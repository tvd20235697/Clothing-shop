import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Truck, Shield, HeadphonesIcon, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import './Home.css';

const Home = () => {
  const { products, addToCart } = useAppContext();
  const navigate = useNavigate();
  const featuredProducts = products.slice(0, 6); // Increased to 6 products for carousel

  // Background images for hero slideshow
  const heroImages = [
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&h=900&fit=crop',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&h=900&fit=crop',
    'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600&h=900&fit=crop',
    'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&h=900&fit=crop',
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&h=900&fit=crop'
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentProductIndex, setCurrentProductIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % heroImages.length
      );
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [heroImages.length]);

  // Auto-scroll for product carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProductIndex((prevIndex) => 
        (prevIndex + 1) % featuredProducts.length
      );
    }, 4000); // Change product every 4 seconds

    return () => clearInterval(interval);
  }, [featuredProducts.length]);

  const handlePrevProduct = () => {
    setCurrentProductIndex((prevIndex) => 
      prevIndex === 0 ? featuredProducts.length - 1 : prevIndex - 1
    );
  };

  const handleNextProduct = () => {
    setCurrentProductIndex((prevIndex) => 
      (prevIndex + 1) % featuredProducts.length
    );
  };

  const handleAddToCart = (product) => {
    // If product has sizes, navigate to detail page to select size
    if (product.sizes && product.sizes.length > 0) {
      navigate(`/products/${product.id}`);
      return;
    }
    
    addToCart(product);
    alert(`Đã thêm "${product.name}" vào giỏ hàng!`);
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        {/* Background slideshow */}
        <div className="hero-slideshow">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`hero-slide ${index === currentImageIndex ? 'active' : ''}`}
              style={{ backgroundImage: `url(${image})` }}
            />
          ))}
        </div>
        
        {/* Overlay */}
        <div className="hero-overlay" />
        
        {/* Content */}
        <div className="hero-content">
          <h1 className="hero-title">Khám Phá Phong Cách Của Bạn</h1>
          <p className="hero-subtitle">
            Bộ sưu tập thời trang mới nhất với chất lượng cao và giá cả hợp lý
          </p>
          <Link to="/products" className="hero-button">
            Mua sắm ngay
          </Link>
        </div>
        
        {/* Slideshow indicators */}
        <div className="hero-indicators">
          {heroImages.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentImageIndex ? 'active' : ''}`}
              onClick={() => setCurrentImageIndex(index)}
              aria-label={`Chuyển đến ảnh ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="feature-card">
          <div className="feature-icon">
            <Truck size={40} />
          </div>
          <h3>Giao hàng miễn phí</h3>
          <p>Miễn phí vận chuyển cho đơn hàng trên 500.000đ</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">
            <Shield size={40} />
          </div>
          <h3>Thanh toán an toàn</h3>
          <p>Bảo mật thông tin 100%</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">
            <ShoppingBag size={40} />
          </div>
          <h3>Đổi trả dễ dàng</h3>
          <p>Đổi trả trong vòng 7 ngày</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">
            <HeadphonesIcon size={40} />
          </div>
          <h3>Hỗ trợ 24/7</h3>
          <p>Luôn sẵn sàng hỗ trợ bạn</p>
        </div>
      </section>

      {/* Charity Fund Section */}
      <section className="charity-intro-section">
        <div className="charity-intro-container">
          <div className="charity-intro-content">
            <div className="charity-icon-wrapper">
              <span className="charity-heart">💝</span>
            </div>
            <h2 className="charity-intro-title">Mua Sắm Có Ý Nghĩa</h2>
            <p className="charity-intro-subtitle">
              Chúng tôi tự động đóng góp <strong className="highlight-text">5%</strong> từ mỗi đơn hàng thành công vào quỹ từ thiện
            </p>
            <div className="charity-features-grid">
              <div className="charity-feature-item">
                <span className="feature-number">5%</span>
                <span className="feature-label">Mỗi đơn hàng</span>
              </div>
              <div className="charity-feature-item">
                <span className="feature-number">100%</span>
                <span className="feature-label">Minh bạch</span>
              </div>
              <div className="charity-feature-item">
                <span className="feature-number">∞</span>
                <span className="feature-label">Lan tỏa yêu thương</span>
              </div>
            </div>
            <p className="charity-intro-description">
              Mỗi sản phẩm bạn mua không chỉ mang lại giá trị cho bản thân mà còn góp phần giúp đỡ 
              những hoàn cảnh khó khăn trong cộng đồng. Cùng chúng tôi lan tỏa yêu thương đến mọi người!
            </p>
            <div className="charity-intro-actions">
              <Link to="/charity" className="charity-learn-more-btn">
                <span>Tìm hiểu thêm</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link to="/products" className="charity-shop-now-btn">
                Mua sắm ngay
              </Link>
            </div>
          </div>
          <div className="charity-intro-visual">
            <div className="charity-visual-circle circle-1"></div>
            <div className="charity-visual-circle circle-2"></div>
            <div className="charity-visual-circle circle-3"></div>
            <div className="charity-visual-icon">
              <span className="visual-emoji">🤝</span>
              <span className="visual-emoji">❤️</span>
              <span className="visual-emoji">🌟</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Carousel */}
      <section className="featured-products">
        <h2 className="section-title">Sản Phẩm Nổi Bật</h2>
        
        <div className="product-carousel-container">
          <button 
            className="carousel-nav-btn prev-btn" 
            onClick={handlePrevProduct}
            aria-label="Sản phẩm trước"
          >
            <ChevronLeft size={28} />
          </button>

          <div className="carousel-content">
            {featuredProducts.map((product, index) => (
              <div 
              key={product.id}
                className={`carousel-slide ${index === currentProductIndex ? 'active' : index === (currentProductIndex - 1 + featuredProducts.length) % featuredProducts.length ? 'prev' : 'next'}`}
              >
                <div className="slide-left">
                  <div className="product-badge">{product.category}</div>
                  <h3 className="product-carousel-title">{product.name}</h3>
                  <p className="product-carousel-description">{product.description}</p>
                  
                  <div className="product-carousel-price">
                    {new Intl.NumberFormat('vi-VN', {
                      style: 'currency',
                      currency: 'VND'
                    }).format(product.price)}
                  </div>
                  
                  {product.sizes && product.sizes.length > 0 && (
                    <div className="available-sizes">
                      <span className="sizes-label">Sizes:</span>
                      <div className="sizes-list">
                        {product.sizes.map(size => (
                          <span key={size} className="size-tag">{size}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="carousel-actions">
                    <button 
                      className="carousel-add-cart"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingBag size={20} />
                      Thêm vào giỏ
                    </button>
                    <Link 
                      to={`/products/${product.id}`}
                      className="carousel-view-detail"
                    >
                      Xem chi tiết
                    </Link>
                  </div>
                </div>

                <div className="slide-right">
                  <div className="product-image-wrapper">
                    <img src={product.image} alt={product.name} />
                    {product.stock < 10 && product.stock > 0 && (
                      <span className="stock-badge-carousel low">Còn {product.stock}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button 
            className="carousel-nav-btn next-btn" 
            onClick={handleNextProduct}
            aria-label="Sản phẩm tiếp theo"
          >
            <ChevronRight size={28} />
          </button>
        </div>

        {/* Carousel Indicators */}
        <div className="carousel-indicators">
          {featuredProducts.map((_, index) => (
            <button
              key={index}
              className={`carousel-indicator ${index === currentProductIndex ? 'active' : ''}`}
              onClick={() => setCurrentProductIndex(index)}
              aria-label={`Chuyển đến sản phẩm ${index + 1}`}
            />
          ))}
        </div>

        <div className="view-all">
          <Link to="/products" className="view-all-button">
            Xem tất cả sản phẩm
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Đăng ký nhận tin</h2>
        <p>Nhận thông tin về sản phẩm mới và ưu đãi đặc biệt</p>
        <div className="newsletter-form">
          <input type="email" placeholder="Nhập email của bạn" />
          <button>Đăng ký</button>
        </div>
      </section>
    </div>
  );
};

export default Home;

