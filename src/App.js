import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import Header from './components/Shared/Header';
import Footer from './components/Shared/Footer';
import Chatbot from './components/User/Chatbot';

// User Pages
import Home from './pages/User/Home';
import Products from './pages/User/Products';
import ProductDetail from './pages/User/ProductDetail';
import Cart from './pages/User/Cart';
import Login from './pages/User/Login';
import Register from './pages/User/Register';
import ForgotPassword from './pages/User/ForgotPassword';
import UserProfile from './pages/User/UserProfile';
import OrderHistory from './pages/User/OrderHistory';
import Promotions from './pages/User/Promotions';
import ChatWithAdmin from './pages/User/ChatWithAdmin';
import CharityFund from './pages/User/CharityFund';

// Admin Pages
import Dashboard from './pages/Admin/Dashboard';
import ProductsManagement from './pages/Admin/ProductsManagement';
import OrdersManagement from './pages/Admin/OrdersManagement';
import AdminProfile from './pages/Admin/AdminProfile';
import UsersManagement from './pages/Admin/UsersManagement';
import PromotionsManagement from './pages/Admin/PromotionsManagement';
import ContactMessages from './pages/Admin/ContactMessages';
import ChatManagement from './pages/Admin/ChatManagement';

import './App.css';

const AppContent = () => {
  const { isAdmin } = useAppContext();

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Routes>
          {!isAdmin ? (
            // User Routes
            <>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/profile" element={<UserProfile />} />
              <Route path="/orders" element={<OrderHistory />} />
              <Route path="/promotions" element={<Promotions />} />
              <Route path="/chat" element={<ChatWithAdmin />} />
              <Route path="/charity" element={<CharityFund />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </>
          ) : (
            // Admin Routes
            <>
              <Route path="/admin" element={<Dashboard />} />
              <Route path="/admin/products" element={<ProductsManagement />} />
              <Route path="/admin/orders" element={<OrdersManagement />} />
              <Route path="/admin/users" element={<UsersManagement />} />
              <Route path="/admin/promotions" element={<PromotionsManagement />} />
              <Route path="/admin/contacts" element={<ContactMessages />} />
              <Route path="/admin/chat" element={<ChatManagement />} />
              <Route path="/admin/profile" element={<AdminProfile />} />
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </>
          )}
        </Routes>
      </main>
      <Footer />
      
      {/* Chatbot for User only */}
      {!isAdmin && <Chatbot />}
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </Router>
  );
}

export default App;