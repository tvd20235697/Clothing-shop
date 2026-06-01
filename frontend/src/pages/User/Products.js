import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, DollarSign } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import ProductCard from '../../components/Shared/ProductCard';
import { categories } from '../../data/products';
import './Products.css';

const Products = () => {
  const { products, addToCart } = useAppContext();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [searchTerm, setSearchTerm] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  const handleAddToCart = (product) => {
    // If product has sizes, navigate to detail page to select size
    if (product.sizes && product.sizes.length > 0) {
      navigate(`/products/${product.id}`);
      return;
    }
    
    addToCart(product);
    alert(`Đã thêm "${product.name}" vào giỏ hàng!`);
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'Tất cả' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const min = minPrice ? parseInt(minPrice) : 0;
    const max = maxPrice ? parseInt(maxPrice) : Infinity;
    const matchesPrice = product.price >= min && product.price <= max;
    
    return matchesCategory && matchesSearch && matchesPrice;
  });

  const handleResetFilters = () => {
    setSelectedCategory('Tất cả');
    setSearchTerm('');
    setMinPrice('');
    setMaxPrice('');
    setCurrentPage(1);
  };

  // Calculate pagination
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reset to page 1 when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchTerm, minPrice, maxPrice]);

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Sản Phẩm</h1>
        <p>Khám phá bộ sưu tập thời trang đa dạng của chúng tôi</p>
      </div>

      <div className="products-container">
        {/* Advanced Filter Bar */}
        <div className="advanced-filter-bar">
          <div className="filter-group">
            <div className="filter-label">
              <Search size={18} />
              <span>Tìm kiếm</span>
            </div>
            <input
              type="text"
              className="filter-input search-input"
              placeholder="Tìm sản phẩm..."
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

        {/* Products Info and Grid */}
        <div className="products-main-full">
          <div className="products-info">
            <p>Hiển thị <strong>{indexOfFirstProduct + 1}-{Math.min(indexOfLastProduct, filteredProducts.length)}</strong> trong tổng số <strong>{filteredProducts.length}</strong> sản phẩm</p>
          </div>

          {filteredProducts.length > 0 ? (
            <>
              <div className="products-grid">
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
            <div className="no-products">
              <p>Không tìm thấy sản phẩm nào</p>
              <button className="reset-btn" onClick={handleResetFilters}>
                Đặt lại bộ lọc
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;

