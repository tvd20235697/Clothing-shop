import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, LayoutDashboard, UserPlus, LogIn, ChevronDown, Package, UserCircle } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import './Header.css';

const Header = () => {
  const { getCartCount, isAdmin, setIsAdmin, currentUser, logout } = useAppContext();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const menuRef = useRef(null);

  const handleToggleRole = () => {
    setIsAdmin(!isAdmin);
    navigate(isAdmin ? '/' : '/admin');
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate('/');
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <img src="/xnel-logo.png" alt="XNEL Logo" className="logo-image" />
          <span className="logo-text">XNEL Fashion</span>
        </Link>

        <nav className="nav">
          {!isAdmin ? (
            <>
              <Link to="/" className="nav-link">Trang chủ</Link>
              <Link to="/products" className="nav-link">Sản phẩm</Link>
              <Link to="/promotions" className="nav-link">Khuyến mãi</Link>
              <Link to="/charity" className="nav-link">💝 Từ thiện</Link>
              <Link to="/chat" className="nav-link">Chat hỗ trợ</Link>
            </>
          ) : (
            <>
              <Link to="/admin" className="nav-link">Dashboard</Link>
              <Link to="/admin/products" className="nav-link">Sản phẩm</Link>
              <Link to="/admin/orders" className="nav-link">Đơn hàng</Link>
              <Link to="/admin/users" className="nav-link">Người dùng</Link>
              <Link to="/admin/promotions" className="nav-link">Khuyến mãi</Link>
              <Link to="/admin/chat" className="nav-link">Chat</Link>
            </>
          )}
        </nav>

        <div className="header-actions">
          {!isAdmin && (
            <Link to="/cart" className="icon-button">
              <ShoppingCart size={24} />
              {getCartCount() > 0 && (
                <span className="cart-badge">{getCartCount()}</span>
              )}
            </Link>
          )}
          
          {currentUser || isAdmin ? (
            <div className="user-dropdown" ref={menuRef}>
              <button 
                className="user-menu-trigger"
                onClick={() => setShowUserMenu(!showUserMenu)}
              >
                <User size={20} />
                <span className="user-name">{currentUser ? currentUser.name : 'Admin'}</span>
                <ChevronDown size={16} className={showUserMenu ? 'rotate' : ''} />
              </button>
              
              {showUserMenu && (
                <div className="user-dropdown-menu">
                  <div className="user-dropdown-header">
                    <UserCircle size={24} />
                    <div className="user-info">
                      <span className="user-menu-name">{currentUser ? currentUser.name : 'Admin'}</span>
                      <span className="user-menu-email">{currentUser ? currentUser.email : 'admin@clothing.com'}</span>
                    </div>
                  </div>
                  
                  <div className="user-dropdown-divider"></div>
                  
                  <Link 
                    to={isAdmin ? "/admin/profile" : "/profile"} 
                    className="user-dropdown-item"
                    onClick={() => setShowUserMenu(false)}
                  >
                    <UserCircle size={18} />
                    <span>Thông tin tài khoản</span>
                  </Link>
                  
                  {!isAdmin && (
                    <Link 
                      to="/orders" 
                      className="user-dropdown-item"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <Package size={18} />
                      <span>Lịch sử đơn hàng</span>
                    </Link>
                  )}
                  
                  <div className="user-dropdown-divider"></div>
                  
                  <button 
                    onClick={handleLogout}
                    className="user-dropdown-item logout-item"
                  >
                    <LogOut size={18} />
                    <span>Đăng xuất</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            !isAdmin && (
              <>
                <Link to="/login" className="auth-btn login-btn">
                  <LogIn size={20} />
                  <span>Đăng nhập</span>
                </Link>
                <Link to="/register" className="auth-btn register-btn">
                  <UserPlus size={20} />
                  <span>Đăng ký</span>
                </Link>
              </>
            )
          )}
          
          <button onClick={handleToggleRole} className="icon-button" title={isAdmin ? "Chế độ User" : "Chế độ Admin"}>
            {isAdmin ? <User size={24} /> : <LayoutDashboard size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

