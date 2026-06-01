import React, { useState, useEffect } from 'react';
import { Plus, X, Search, Filter } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import ProductCard from '../../components/Shared/ProductCard';
import { categories } from '../../data/products';
import './ProductsManagement.css';

const ProductsManagement = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useAppContext();
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;
  const [formData, setFormData] = useState({
    name: '',
    category: 'Áo Nam',
    price: '',
    salePrice: '',
    image: '',
    description: '',
    stock: ''
  });

  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        category: product.category,
        price: product.price,
        salePrice: product.salePrice || '',
        image: product.image,
        description: product.description,
        stock: product.stock
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        category: 'Áo Nam',
        price: '',
        salePrice: '',
        image: '',
        description: '',
        stock: ''
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingProduct(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      salePrice: formData.salePrice ? parseFloat(formData.salePrice) : null,
      stock: parseInt(formData.stock)
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
      alert('Cập nhật sản phẩm thành công!');
    } else {
      addProduct(productData);
      alert('Thêm sản phẩm thành công!');
    }

    handleCloseModal();
  };

  const handleDelete = (productId) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      deleteProduct(productId);
      alert('Đã xóa sản phẩm!');
    }
  };

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Tất cả' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('Tất cả');
    setCurrentPage(1);
  };

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory]);

  return (
    <div className="products-management">
      <div className="management-header">
        <div>
          <h1>Quản Lý Sản Phẩm</h1>
          <p>Quản lý tất cả sản phẩm trong cửa hàng</p>
        </div>
        <button onClick={() => handleOpenModal()} className="add-product-btn">
          <Plus size={20} />
          <span>Thêm sản phẩm</span>
        </button>
      </div>

      <div className="products-stats">
        <div className="stat-item">
          <span className="stat-label">Tổng sản phẩm:</span>
          <span className="stat-value">{products.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Còn hàng:</span>
          <span className="stat-value">{products.filter(p => p.stock > 0).length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Hết hàng:</span>
          <span className="stat-value">{products.filter(p => p.stock === 0).length}</span>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="admin-filter-bar">
        <div className="admin-filter-group">
          <div className="admin-filter-label">
            <Search size={18} />
            <span>Tìm kiếm</span>
          </div>
          <input
            type="text"
            className="admin-filter-input"
            placeholder="Tìm theo tên hoặc mô tả..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="admin-filter-group">
          <div className="admin-filter-label">
            <Filter size={18} />
            <span>Danh mục</span>
          </div>
          <select
            className="admin-filter-select"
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

        <button className="admin-reset-btn" onClick={handleResetFilters}>
          Đặt lại
        </button>
      </div>

      {/* Products Info */}
      <div className="admin-products-info">
        <p>Hiển thị <strong>{indexOfFirstProduct + 1}-{Math.min(indexOfLastProduct, filteredProducts.length)}</strong> trong tổng số <strong>{filteredProducts.length}</strong> sản phẩm</p>
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <>
          <div className="products-grid">
            {currentProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                isAdmin={true}
                onEdit={handleOpenModal}
                onDelete={handleDelete}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="admin-pagination">
              <button 
                className="admin-pagination-btn"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Trước
              </button>

              {[...Array(totalPages)].map((_, index) => {
                const pageNumber = index + 1;
                if (
                  pageNumber === 1 ||
                  pageNumber === totalPages ||
                  (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                ) {
                  return (
                    <button
                      key={pageNumber}
                      className={`admin-pagination-btn ${currentPage === pageNumber ? 'active' : ''}`}
                      onClick={() => handlePageChange(pageNumber)}
                    >
                      {pageNumber}
                    </button>
                  );
                } else if (
                  pageNumber === currentPage - 2 ||
                  pageNumber === currentPage + 2
                ) {
                  return <span key={pageNumber} className="admin-pagination-ellipsis">...</span>;
                }
                return null;
              })}

              <button 
                className="admin-pagination-btn"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Sau
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="no-products-admin">
          <p>Không tìm thấy sản phẩm nào</p>
          <button className="admin-reset-btn" onClick={handleResetFilters}>
            Đặt lại bộ lọc
          </button>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingProduct ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}</h2>
              <button onClick={handleCloseModal} className="close-btn">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="product-form">
              <div className="form-group">
                <label>Tên sản phẩm *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Danh mục *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                >
                  {categories.filter(c => c !== 'Tất cả').map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Giá gốc (VNĐ) *</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                    min="0"
                  />
                </div>

                <div className="form-group">
                  <label>Giá khuyến mãi (VNĐ)</label>
                  <input
                    type="number"
                    value={formData.salePrice}
                    onChange={(e) => setFormData({ ...formData, salePrice: e.target.value })}
                    min="0"
                    max={formData.price}
                    placeholder="Để trống nếu không giảm giá"
                  />
                </div>
              </div>

              {formData.salePrice && formData.price && (
                <div className="discount-preview">
                  <span className="preview-label">Giảm giá:</span>
                  <span className="preview-value">
                    {Math.round(((parseFloat(formData.price) - parseFloat(formData.salePrice)) / parseFloat(formData.price)) * 100)}%
                  </span>
                  <span className="preview-emoji">🎉</span>
                </div>
              )}

              <div className="form-row">
                <div className="form-group">
                  <label>Số lượng *</label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    required
                    min="0"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>URL hình ảnh *</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  required
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="form-group">
                <label>Mô tả *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  rows="4"
                />
              </div>

              <div className="form-actions">
                <button type="button" onClick={handleCloseModal} className="cancel-btn">
                  Hủy
                </button>
                <button type="submit" className="submit-btn">
                  {editingProduct ? 'Cập nhật' : 'Thêm sản phẩm'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductsManagement;

















