import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import ProductCard from '../../components/Shared/ProductCard';
import { Tag, Copy, CheckCircle, Gift, Percent, Search, Filter, DollarSign } from 'lucide-react';
import { categories } from '../../data/products';
import './Promotions.css';

const Promotions = () => {
  const { products, discountCodes, currentUser, addToCart, loadAvailableDiscountCodes } = useAppContext();
  const [copiedCode, setCopiedCode] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  // Load available discount codes when component mounts
  useEffect(() => {
    loadAvailableDiscountCodes();
  }, []);

  // Filter sale products with search and filters
  const saleProducts = products.filter(product => {
    if (!product.salePrice) return false;
    
    const matchesCategory = selectedCategory === 'Tất cả' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const min = minPrice ? parseInt(minPrice) : 0;
    const max = maxPrice ? parseInt(maxPrice) : Infinity;
    const productPrice = product.salePrice || product.price;
    const matchesPrice = productPrice >= min && productPrice <= max;
    
    return matchesCategory && matchesSearch && matchesPrice;
  });

  const availableCodes = discountCodes.filter(code => 
    code.isActive && 
    (code.forUserId === null || code.forUserId === currentUser?.id || code.forUser === null || code.forUser === currentUser?.id)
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

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('Tất cả');
    setMinPrice('');
    setMaxPrice('');
    setCurrentPage(1);
  };

  // Calculate pagination
  const totalPages = Math.ceil(saleProducts.length / productsPerPage);
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = saleProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchTerm, minPrice, maxPrice]);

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
                      {(code.forUserId || code.forUser) && (
                        <span className="exclusive-badge">Riêng cho bạn</span>
                      )}
                    </div>
                  </div>
                  
                  <p className="code-description">{code.description}</p>
                  
                  <div className="code-info">
                    <span className="info-item">
                      Đơn tối thiểu: <strong>{formatPrice(code.minOrderAmount || code.minOrder || 0)}</strong>
                    </span>
                    {code.expiryDate && (
                      <span className="info-item">
                        HSD: <strong>{formatDate(code.expiryDate)}</strong>
                      </span>
                    )}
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

          {/* Search and Filter Bar */}
          <div className="advanced-filter-bar">
            <div className="filter-group">
              <div className="filter-label">
                <Search size={18} />
                <span>Tìm kiếm</span>
              </div>
              <input
                type="text"
                className="filter-input search-input"
                placeholder="Tìm sản phẩm khuyến mãi..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <div className="filter-label">
                <Filter size={18} />
                <span>Danh mục</span>
              </div>
              <select
                className="filter-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group price-range">
              <div className="filter-label">
                <DollarSign size={18} />
                <span>Khoảng giá</span>
              </div>
              <div className="price-inputs">
                <input
                  type="number"
                  className="filter-input price-input"
                  placeholder="Từ"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  min="0"
                />
                <span className="price-separator">-</span>
                <input
                  type="number"
                  className="filter-input price-input"
                  placeholder="Đến"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  min="0"
                />
              </div>
            </div>

            <button className="reset-filters-btn" onClick={handleResetFilters}>
              Đặt lại
            </button>
          </div>

          {/* Products Count */}
          <div className="products-info">
            <p>Hiển thị <strong>{indexOfFirstProduct + 1}-{Math.min(indexOfLastProduct, saleProducts.length)}</strong> trong tổng số <strong>{saleProducts.length}</strong> sản phẩm khuyến mãi</p>
          </div>

          {saleProducts.length > 0 ? (
            <>
              <div className="sale-products-grid">
                {currentProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination">
                  <button 
                    className="pagination-btn"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    Trước
                  </button>

                  {[...Array(totalPages)].map((_, index) => {
                    const pageNumber = index + 1;
                    // Show first page, last page, current page, and pages around current
                    if (
                      pageNumber === 1 ||
                      pageNumber === totalPages ||
                      (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                    ) {
                      return (
                        <button
                          key={pageNumber}
                          className={`pagination-btn ${currentPage === pageNumber ? 'active' : ''}`}
                          onClick={() => handlePageChange(pageNumber)}
                        >
                          {pageNumber}
                        </button>
                      );
                    } else if (
                      pageNumber === currentPage - 2 ||
                      pageNumber === currentPage + 2
                    ) {
                      return <span key={pageNumber} className="pagination-ellipsis">...</span>;
                    }
                    return null;
                  })}

                  <button 
                    className="pagination-btn"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    Sau
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="no-sales">
              <p>Không tìm thấy sản phẩm khuyến mãi nào</p>
              <button className="reset-btn" onClick={handleResetFilters}>
                Đặt lại bộ lọc
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Promotions;









