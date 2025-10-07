import React, { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/authService';
import productService from '../services/productService';
import orderService from '../services/orderService';
import reviewService from '../services/reviewService';
import discountService from '../services/discountService';
import contactService from '../services/contactService';
import userService from '../services/userService';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentUser, setCurrentUser] = useState(authService.getCurrentUser());
  const [users, setUsers] = useState([]);
  const [contactMessages, setContactMessages] = useState([]);
  const [discountCodes, setDiscountCodes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load products from API on mount
  useEffect(() => {
    loadProducts();
  }, []);

  // Load user-specific data when user changes
  useEffect(() => {
    if (currentUser) {
      if (currentUser.role === 'ADMIN') {
        setIsAdmin(true);
        loadAdminData();
      } else {
        loadUserData();
      }
    }
  }, [currentUser]);

  const loadProducts = async () => {
    try {
      const data = await productService.getAllProducts();
      setProducts(data);
    } catch (error) {
      console.error('Failed to load products:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUserData = async () => {
    try {
      const myOrders = await orderService.getMyOrders();
      setOrders(myOrders);
    } catch (error) {
      console.error('Failed to load user data:', error);
    }
  };

  const loadAdminData = async () => {
    try {
      const [allOrders, allUsers, allCodes, messages] = await Promise.all([
        orderService.getAllOrders(),
        userService.getAllUsers(),
        discountService.getAllCodes(),
        contactService.getAllMessages()
      ]);
      setOrders(allOrders);
      setUsers(allUsers);
      setDiscountCodes(allCodes);
      setContactMessages(messages);
    } catch (error) {
      console.error('Failed to load admin data:', error);
    }
  };

  // Cart functions
  const addToCart = (product, quantity = 1) => {
    // Check if same product with same size exists
    const existingItem = cart.find(item => 
      item.id === product.id && item.selectedSize === product.selectedSize
    );
    
    // Use sale price if available
    const priceToUse = product.salePrice || product.price;
    
    if (existingItem) {
      setCart(cart.map(item =>
        (item.id === product.id && item.selectedSize === product.selectedSize)
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      // Add new item with unique cartItemId to handle same product with different sizes
      setCart([...cart, { 
        ...product, 
        quantity,
        finalPrice: priceToUse,
        cartItemId: `${product.id}-${product.selectedSize || 'no-size'}-${Date.now()}`
      }]);
    }
  };

  const removeFromCart = (cartItemId) => {
    setCart(cart.filter(item => (item.cartItemId || item.id) !== cartItemId));
  };

  const updateCartQuantity = (cartItemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
    } else {
      setCart(cart.map(item =>
        (item.cartItemId || item.id) === cartItemId ? { ...item, quantity } : item
      ));
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const price = item.salePrice || item.price;
      return total + (price * item.quantity);
    }, 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  // Order functions
  const createOrder = (orderData) => {
    const subtotal = getCartTotal();
    const shipping = subtotal >= 500000 ? 0 : 30000;
    const discount = orderData.discountAmount || 0;
    const finalTotal = subtotal + shipping - discount;

    const newOrder = {
      id: Date.now(),
      items: [...cart],
      subtotal: subtotal,
      shipping: shipping,
      discount: discount,
      total: finalTotal,
      status: 'Đang xử lý',
      date: new Date().toISOString(),
      ...orderData
    };
    setOrders([...orders, newOrder]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(orders.map(order =>
      order.id === orderId ? { ...order, status } : order
    ));
  };

  // Product functions (Admin)
  const addProduct = async (product) => {
    try {
      const newProduct = await productService.createProduct(product);
      setProducts([...products, newProduct]);
      return newProduct;
    } catch (error) {
      console.error('Add product error:', error);
      throw error;
    }
  };

  const updateProduct = async (productId, updatedProduct) => {
    try {
      const updated = await productService.updateProduct(productId, updatedProduct);
      setProducts(products.map(product =>
        product.id === productId ? updated : product
      ));
      return updated;
    } catch (error) {
      console.error('Update product error:', error);
      throw error;
    }
  };

  const deleteProduct = async (productId) => {
    try {
      await productService.deleteProduct(productId);
      setProducts(products.filter(product => product.id !== productId));
    } catch (error) {
      console.error('Delete product error:', error);
      throw error;
    }
  };

  // Review functions
  const addReview = async (productId, review) => {
    try {
      const reviewData = {
        productId,
        authorName: review.author,
        rating: review.rating,
        text: review.text,
        userId: currentUser?.id
      };
      await reviewService.createReview(reviewData);
      
      // Reload product to get updated reviews
      await loadProducts();
    } catch (error) {
      console.error('Add review error:', error);
      throw error;
    }
  };

  // Authentication functions
  const register = async (userData) => {
    try {
      const response = await authService.register(userData);
      setCurrentUser(response);
      if (response.role === 'ADMIN') {
        setIsAdmin(true);
      }
      return true;
    } catch (error) {
      console.error('Register error:', error);
      return false;
    }
  };

  const login = async (email, password) => {
    try {
      const response = await authService.login({ email, password });
      setCurrentUser(response);
      if (response.role === 'ADMIN') {
        setIsAdmin(true);
      }
      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = () => {
    authService.logout();
    setCurrentUser(null);
    setIsAdmin(false);
    clearCart();
  };

  // User management functions
  const deleteUser = async (userId) => {
    try {
      await userService.deleteUser(userId);
      setUsers(users.filter(user => user.id !== userId));
    } catch (error) {
      console.error('Delete user error:', error);
      throw error;
    }
  };

  // Discount code functions
  const addDiscountCode = (discountData) => {
    const newCode = {
      ...discountData,
      id: Date.now(),
      isActive: true
    };
    setDiscountCodes([...discountCodes, newCode]);
  };

  const updateDiscountCode = (codeId, updatedData) => {
    setDiscountCodes(discountCodes.map(code =>
      code.id === codeId ? { ...code, ...updatedData } : code
    ));
  };

  const deleteDiscountCode = (codeId) => {
    setDiscountCodes(discountCodes.filter(code => code.id !== codeId));
  };

  const applyDiscountCode = (code, orderTotal, userId = null) => {
    const discount = discountCodes.find(d => 
      d.code === code.toUpperCase() && 
      d.isActive &&
      (d.forUser === null || d.forUser === userId) &&
      orderTotal >= d.minOrder
    );

    if (!discount) return null;

    const discountAmount = discount.type === 'percentage'
      ? (orderTotal * discount.discount) / 100
      : discount.discount;

    return {
      ...discount,
      discountAmount
    };
  };

  // Promotion functions
  const setSalePrice = (productId, salePrice) => {
    setProducts(products.map(product =>
      product.id === productId ? { ...product, salePrice } : product
    ));
  };

  const removeSalePrice = (productId) => {
    setProducts(products.map(product => {
      if (product.id === productId) {
        const { salePrice, ...rest } = product;
        return rest;
      }
      return product;
    }));
  };

  // Contact message functions
  const submitContactMessage = (messageData) => {
    const newMessage = {
      id: Date.now(),
      ...messageData,
      date: new Date().toISOString(),
      isRead: false
    };
    setContactMessages([newMessage, ...contactMessages]);
  };

  const markMessageAsRead = (messageId) => {
    setContactMessages(contactMessages.map(msg =>
      msg.id === messageId ? { ...msg, isRead: true } : msg
    ));
  };

  const deleteContactMessage = (messageId) => {
    setContactMessages(contactMessages.filter(msg => msg.id !== messageId));
  };

  const getUnreadMessagesCount = () => {
    return contactMessages.filter(msg => !msg.isRead).length;
  };

  const value = {
    products,
    cart,
    orders,
    isAdmin,
    setIsAdmin,
    currentUser,
    users,
    discountCodes,
    contactMessages,
    loading,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    getCartTotal,
    getCartCount,
    createOrder,
    updateOrderStatus,
    addProduct,
    updateProduct,
    deleteProduct,
    addReview,
    register,
    login,
    logout,
    deleteUser,
    addDiscountCode,
    updateDiscountCode,
    deleteDiscountCode,
    applyDiscountCode,
    setSalePrice,
    removeSalePrice,
    submitContactMessage,
    markMessageAsRead,
    deleteContactMessage,
    getUnreadMessagesCount,
    loadProducts,
    loadAdminData
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

