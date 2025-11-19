import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Tag, Plus, Edit, Trash2, Percent, X } from 'lucide-react';
import './PromotionsManagement.css';

const PromotionsManagement = () => {
  const { 
    products, 
    users,
    discountCodes, 
    setSalePrice, 
    removeSalePrice,
    addDiscountCode,
    updateDiscountCode,
    deleteDiscountCode
  } = useAppContext();

  const [showProductModal, setShowProductModal] = useState(false);
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingCode, setEditingCode] = useState(null);
  const [salePrice, setSalePriceInput] = useState('');
  
  const [codeForm, setCodeForm] = useState({
    code: '',
    discount: '',
    type: 'percentage',
    description: '',
    minOrder: '',
    expiryDate: '',
    forUser: null
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleSetSalePrice = async () => {
    if (editingProduct && salePrice) {
      try {
        await setSalePrice(editingProduct.id, parseInt(salePrice));
        alert('✅ Đã set giá sale thành công!');
        setShowProductModal(false);
        setEditingProduct(null);
        setSalePriceInput('');
      } catch (error) {
        alert('❌ Lỗi: ' + (error.message || error));
      }
    }
  };

  const handleRemoveSale = async (productId) => {
    if (window.confirm('Bạn có chắc muốn xóa giá khuyến mãi?')) {
      try {
        await removeSalePrice(productId);
        alert('✅ Đã xóa giá sale thành công!');
      } catch (error) {
        alert('❌ Lỗi: ' + (error.message || error));
      }
    }
  };

  const handleSaveCode = async () => {
    if (!codeForm.code || !codeForm.discount || !codeForm.description) {
      alert('Vui lòng điền đầy đủ thông tin!');
      return;
    }

    try {
      const codeData = {
        code: codeForm.code.toUpperCase(),
        discountType: codeForm.type,
        discountValue: parseFloat(codeForm.discount),
        description: codeForm.description,
        minOrderAmount: parseFloat(codeForm.minOrder) || 0,
        expiryDate: codeForm.expiryDate || null,
        forUserId: codeForm.forUser === 'all' ? null : (codeForm.forUser || null),
        isActive: true
      };

      if (editingCode) {
        await updateDiscountCode(editingCode.id, codeData);
        alert('✅ Cập nhật mã giảm giá thành công!');
      } else {
        await addDiscountCode(codeData);
        alert('✅ Thêm mã giảm giá thành công!');
      }

      setShowCodeModal(false);
      setEditingCode(null);
      setCodeForm({
        code: '',
        discount: '',
        type: 'percentage',
        description: '',
        minOrder: '',
        expiryDate: '',
        forUser: null
      });
    } catch (error) {
      alert('❌ Lỗi: ' + (error.message || error));
    }
  };

  const handleEditCode = (code) => {
    setEditingCode(code);
    setCodeForm({
      code: code.code,
      discount: (code.discountValue || code.discount || '').toString(),
      type: code.discountType || code.type || 'percentage',
      description: code.description,
      minOrder: (code.minOrderAmount || code.minOrder || '').toString(),
      expiryDate: code.expiryDate,
      forUser: code.forUserId || code.forUser || 'all'
    });
    setShowCodeModal(true);
  };

  const handleDeleteCode = async (codeId) => {
    if (window.confirm('Bạn có chắc muốn xóa mã này?')) {
      try {
        await deleteDiscountCode(codeId);
        alert('✅ Xóa mã giảm giá thành công!');
      } catch (error) {
        alert('❌ Lỗi: ' + (error.message || error));
      }
    }
  };

  return (
    <div className="promotions-management">
      <div className="promo-header">
        <h1>Quản Lý Khuyến Mãi</h1>
        <p>Quản lý giá sale và mã giảm giá</p>
      </div>

      <div className="promo-content">
        {/* Products Sale Pricing */}
        <section className="promo-section">
          <div className="section-title">
            <Tag size={24} />
            <h2>Giá Khuyến Mãi Sản Phẩm</h2>
          </div>

          <div className="products-sale-table">
            <table>
              <thead>
                <tr>
                  <th>Sản phẩm</th>
                  <th>Giá gốc</th>
                  <th>Giá sale</th>
                  <th>Giảm</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id}>
                    <td>
                      <div className="product-cell">
                        <img src={product.image} alt={product.name} />
                        <span>{product.name}</span>
                      </div>
                    </td>
                    <td className="price-cell">{formatPrice(product.price)}</td>
                    <td className="price-cell">
                      {product.salePrice ? (
                        <span className="sale-price-highlight">{formatPrice(product.salePrice)}</span>
                      ) : (
                        <span className="no-sale">-</span>
                      )}
                    </td>
                    <td>
                      {product.salePrice && (
                        <span className="discount-percent">
                          -{Math.round(((product.price - product.salePrice) / product.price) * 100)}%
                        </span>
                      )}
                    </td>
                    <td>
                      <div className="action-buttons-promo">
                        <button 
                          className="btn-set-sale"
                          onClick={() => {
                            setEditingProduct(product);
                            setSalePriceInput(product.salePrice || '');
                            setShowProductModal(true);
                          }}
                        >
                          <Edit size={16} />
                        </button>
                        {product.salePrice && (
                          <button 
                            className="btn-remove-sale"
                            onClick={() => handleRemoveSale(product.id)}
                          >
                            <X size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Discount Codes */}
        <section className="promo-section">
          <div className="section-title">
            <Percent size={24} />
            <h2>Mã Giảm Giá</h2>
            <button 
              className="btn-add-code"
              onClick={() => setShowCodeModal(true)}
            >
              <Plus size={18} />
              Thêm mã mới
            </button>
          </div>

          <div className="codes-grid">
            {discountCodes.map(code => (
              <div key={code.id} className="code-card-admin">
                <div className="code-card-header">
                  <span className="code-display">{code.code}</span>
                  <div className="code-card-actions">
                    <button onClick={() => handleEditCode(code)}>
                      <Edit size={16} />
                    </button>
                    <button onClick={() => handleDeleteCode(code.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                
                <p className="code-desc">{code.description}</p>
                
                <div className="code-details-admin">
                  <span>
                    Giảm: <strong>
                      {(code.discountType || code.type) === 'percentage' 
                        ? `${code.discountValue || code.discount}%` 
                        : formatPrice(code.discountValue || code.discount)}
                    </strong>
                  </span>
                  <span>Đơn tối thiểu: <strong>{formatPrice(code.minOrderAmount || code.minOrder || 0)}</strong></span>
                  <span>
                    {(code.forUserId || code.forUser) ? (
                      <span className="user-specific">Riêng 1 user</span>
                    ) : (
                      <span className="all-users">Tất cả user</span>
                    )}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Set Sale Price Modal */}
      {showProductModal && editingProduct && (
        <div className="modal-overlay" onClick={() => setShowProductModal(false)}>
          <div className="modal-promo" onClick={(e) => e.stopPropagation()}>
            <h3>Thiết lập giá khuyến mãi</h3>
            <p className="modal-product-name">{editingProduct.name}</p>
            
            <div className="form-group-promo">
              <label>Giá gốc</label>
              <input type="text" value={formatPrice(editingProduct.price)} disabled />
            </div>

            <div className="form-group-promo">
              <label>Giá khuyến mãi *</label>
              <input 
                type="number"
                value={salePrice}
                onChange={(e) => setSalePriceInput(e.target.value)}
                placeholder="Nhập giá khuyến mãi"
                max={editingProduct.price}
              />
            </div>

            {salePrice && (
              <div className="preview-discount">
                Giảm: <strong>{Math.round(((editingProduct.price - parseInt(salePrice)) / editingProduct.price) * 100)}%</strong>
              </div>
            )}

            <div className="modal-actions-promo">
              <button className="btn-cancel" onClick={() => setShowProductModal(false)}>
                Hủy
              </button>
              <button className="btn-save" onClick={handleSetSalePrice}>
                Lưu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Discount Code Modal */}
      {showCodeModal && (
        <div className="modal-overlay" onClick={() => setShowCodeModal(false)}>
          <div className="modal-promo large" onClick={(e) => e.stopPropagation()}>
            <h3>{editingCode ? 'Chỉnh sửa mã giảm giá' : 'Thêm mã giảm giá mới'}</h3>
            
            <div className="form-group-promo">
              <label>Mã giảm giá *</label>
              <input 
                type="text"
                value={codeForm.code}
                onChange={(e) => setCodeForm({...codeForm, code: e.target.value.toUpperCase()})}
                placeholder="VD: SUMMER2024"
              />
            </div>

            <div className="form-row">
              <div className="form-group-promo">
                <label>Loại giảm giá *</label>
                <select 
                  value={codeForm.type}
                  onChange={(e) => setCodeForm({...codeForm, type: e.target.value})}
                >
                  <option value="percentage">Phần trăm (%)</option>
                  <option value="fixed">Số tiền cố định (đ)</option>
                </select>
              </div>

              <div className="form-group-promo">
                <label>Giá trị giảm *</label>
                <input 
                  type="number"
                  value={codeForm.discount}
                  onChange={(e) => setCodeForm({...codeForm, discount: e.target.value})}
                  placeholder={codeForm.type === 'percentage' ? '10' : '50000'}
                />
              </div>
            </div>

            <div className="form-group-promo">
              <label>Mô tả *</label>
              <textarea 
                value={codeForm.description}
                onChange={(e) => setCodeForm({...codeForm, description: e.target.value})}
                placeholder="Mô tả về mã giảm giá..."
                rows="3"
              />
            </div>

            <div className="form-row">
              <div className="form-group-promo">
                <label>Đơn hàng tối thiểu</label>
                <input 
                  type="number"
                  value={codeForm.minOrder}
                  onChange={(e) => setCodeForm({...codeForm, minOrder: e.target.value})}
                  placeholder="0"
                />
              </div>

              <div className="form-group-promo">
                <label>Ngày hết hạn</label>
                <input 
                  type="date"
                  value={codeForm.expiryDate}
                  onChange={(e) => setCodeForm({...codeForm, expiryDate: e.target.value})}
                />
              </div>
            </div>

            <div className="form-group-promo">
              <label>Áp dụng cho</label>
              <select 
                value={codeForm.forUser || 'all'}
                onChange={(e) => setCodeForm({...codeForm, forUser: e.target.value})}
              >
                <option value="all">Tất cả người dùng</option>
                {users.map(user => (
                  <option key={user.id} value={user.id}>
                    {user.name} ({user.email})
                  </option>
                ))}
              </select>
            </div>

            <div className="modal-actions-promo">
              <button className="btn-cancel" onClick={() => {
                setShowCodeModal(false);
                setEditingCode(null);
              }}>
                Hủy
              </button>
              <button className="btn-save" onClick={handleSaveCode}>
                {editingCode ? 'Cập nhật' : 'Thêm mã'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PromotionsManagement;

