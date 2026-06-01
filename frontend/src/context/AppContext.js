import React, { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/authService';
import productService from '../services/productService';
import orderService from '../services/orderService';
import reviewService from '../services/reviewService';
import discountService from '../services/discountService';
import contactService from '../services/contactService';
import userService from '../services/userService';
import chatService from '../services/chatService';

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
      console.log('Loading products from API...');
      const data = await productService.getAllProducts();
      console.log('Products loaded:', data?.length || 0, 'products');
      console.log('Sample product:', data?.[0]);
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to load products:', error);
      console.error('Error details:', error.response?.data || error.message);
      setProducts([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  };

  const loadUserData = async () => {
    try {
      const myOrders = await orderService.getMyOrders();
      setOrders(Array.isArray(myOrders) ? myOrders : []);
      console.log('User orders loaded:', myOrders?.length || 0);
    } catch (error) {
      console.error('Failed to load user data:', error);
      setOrders([]);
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
      
      // Ensure we set arrays even if response is empty
      setOrders(Array.isArray(allOrders) ? allOrders : []);
      setUsers(Array.isArray(allUsers) ? allUsers : []);
      setDiscountCodes(Array.isArray(allCodes) ? allCodes : []);
      setContactMessages(Array.isArray(messages) ? messages : []);
      
      console.log('Admin data loaded:', {
        orders: allOrders?.length || 0,
        users: allUsers?.length || 0,
        codes: allCodes?.length || 0,
        messages: messages?.length || 0
      });
    } catch (error) {
      console.error('Failed to load admin data:', error);
      // Set empty arrays on error to prevent undefined
      setOrders([]);
      setUsers([]);
      setDiscountCodes([]);
      setContactMessages([]);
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
  const createOrder = async (orderData) => {
    try {
      // Prepare order data for backend
      const orderRequest = {
        name: orderData.name,
        phone: orderData.phone,
        email: orderData.userEmail || currentUser?.email,
        address: orderData.address,
        note: orderData.note || '',
        discountCode: orderData.discountCode || null,
        items: cart.map(item => ({
          productId: item.id,
          productName: item.name,
          productImage: item.image,
          selectedSize: item.selectedSize || '',
          price: item.salePrice || item.price,
          quantity: item.quantity
        }))
      };

      // Call backend API
      const createdOrder = await orderService.createOrder(orderRequest);
      
      // Reload orders from backend to get updated list
      const updatedOrders = await orderService.getMyOrders();
      setOrders(updatedOrders);
      
    clearCart();
      
      return createdOrder;
    } catch (error) {
      console.error('Create order error:', error);
      throw error;
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      const updated = await orderService.updateOrderStatus(orderId, status);
      
      // Reload all orders from backend to ensure sync
      if (currentUser?.role === 'ADMIN') {
        const allOrders = await orderService.getAllOrders();
        setOrders(allOrders);
      } else {
        const myOrders = await orderService.getMyOrders();
        setOrders(myOrders);
      }
      
      return updated;
    } catch (error) {
      console.error('Update order status error:', error);
      throw error;
    }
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
  const addDiscountCode = async (discountData) => {
    try {
      const newCode = await discountService.createCode(discountData);
    setDiscountCodes([...discountCodes, newCode]);
      return newCode;
    } catch (error) {
      console.error('Add discount code error:', error);
      throw error;
    }
  };

  const updateDiscountCode = async (codeId, updatedData) => {
    try {
      const updated = await discountService.updateCode(codeId, updatedData);
    setDiscountCodes(discountCodes.map(code =>
        code.id === codeId ? updated : code
    ));
      return updated;
    } catch (error) {
      console.error('Update discount code error:', error);
      throw error;
    }
  };

  const deleteDiscountCode = async (codeId) => {
    try {
      await discountService.deleteCode(codeId);
    setDiscountCodes(discountCodes.filter(code => code.id !== codeId));
    } catch (error) {
      console.error('Delete discount code error:', error);
      throw error;
    }
  };

  const applyDiscountCode = async (code, orderTotal, userId = null) => {
    try {
      const result = await discountService.validateCode(code, orderTotal, userId);
      if (result && result.valid) {
    return {
          code: code,
          discountAmount: result.discountAmount
        };
      }
      return null;
    } catch (error) {
      console.error('Apply discount code error:', error);
      return null;
    }
  };

  // Promotion functions
  const setSalePrice = async (productId, salePrice) => {
    try {
      const updated = await productService.setSalePrice(productId, salePrice);
      setProducts(products.map(product =>
        product.id === productId ? updated : product
      ));
      return updated;
    } catch (error) {
      console.error('Set sale price error:', error);
      throw error;
    }
  };

  const removeSalePrice = async (productId) => {
    try {
      const updated = await productService.setSalePrice(productId, null);
      setProducts(products.map(product =>
        product.id === productId ? updated : product
      ));
      return updated;
    } catch (error) {
      console.error('Remove sale price error:', error);
      throw error;
    }
  };

  // Contact message functions
  const submitContactMessage = async (messageData) => {
    try {
      const newMessage = await contactService.submitMessage(messageData);
      setContactMessages([newMessage, ...contactMessages]);
      return newMessage;
    } catch (error) {
      console.error('Submit contact message error:', error);
      throw error;
    }
  };

  const loadAvailableDiscountCodes = async () => {
    try {
      const codes = await discountService.getAvailableCodes(currentUser?.id);
      setDiscountCodes(codes);
    } catch (error) {
      console.error('Load discount codes error:', error);
    }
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

  // Chat functions
  const loadContactMessages = async () => {
    try {
      const messages = await contactService.getAllMessages();
      setContactMessages(messages);
    } catch (error) {
      console.error('Error loading contact messages:', error);
    }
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
    loadAvailableDiscountCodes,
    setSalePrice,
    removeSalePrice,
    submitContactMessage,
    markMessageAsRead,
    deleteContactMessage,
    getUnreadMessagesCount,
    loadProducts,
    loadUserData,
    loadAdminData,
    loadContactMessages
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

