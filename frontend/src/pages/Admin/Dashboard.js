import React, { useMemo, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, ShoppingCart, DollarSign, TrendingUp, Users, MessageSquare, Heart } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import charityService from '../../services/charityService';
import chatService from '../../services/chatService';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import './Dashboard.css';
import './DashboardCharity.css';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Dashboard = () => {
  const { products, orders, users } = useAppContext();
  const [charityStats, setCharityStats] = useState({ totalFund: 0, totalContributions: 0 });
  const [chatStats, setChatStats] = useState({ totalMessages: 0, unreadCount: 0 });
  
  // Date range state for custom date selection
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: ''
  });

  // Ensure arrays are valid
  const ordersList = Array.isArray(orders) ? orders : [];
  const productsList = Array.isArray(products) ? products : [];
  const usersList = Array.isArray(users) ? users : [];

  const totalProducts = productsList.length;
  const totalOrders = ordersList.length;
  
  // Chỉ tính doanh thu từ đơn đã giao hàng/hoàn thành
  const completedOrders = ordersList.filter(order => 
    order.status === 'Đã giao hàng' || order.status === 'Hoàn thành' || order.status === 'Đã giao'
  );
  const totalRevenue = completedOrders.reduce((sum, order) => sum + (order.total || 0), 0);
  
  const pendingOrders = ordersList.filter(order => order.status === 'Đang xử lý').length;
  const totalUsers = usersList.length;

  useEffect(() => {
    loadCharityStats();
    loadChatStats();
  }, []);

  const [charityContributions, setCharityContributions] = useState([]);

  const loadCharityStats = async () => {
    try {
      const stats = await charityService.getStatistics();
      setCharityStats(stats);
      
      // Lấy danh sách đóng góp từ CharityFund database
      if (stats.contributions && Array.isArray(stats.contributions)) {
        setCharityContributions(stats.contributions);
        console.log('Charity contributions loaded:', stats.contributions.length);
      }
    } catch (error) {
      console.error('Error loading charity stats:', error);
    }
  };

  const loadChatStats = async () => {
    try {
      const conversations = await chatService.getAllConversations();
      // Tính tổng số tin nhắn từ tất cả conversations
      const totalMessages = conversations.reduce((sum, conv) => {
        return sum + (conv.messages ? conv.messages.length : 0);
      }, 0);
      
      // Đếm số tin nhắn chưa đọc
      const unreadCount = conversations.filter(conv => conv.hasUnreadMessages).length;
      
      setChatStats({ totalMessages, unreadCount });
    } catch (error) {
      console.error('Error loading chat stats:', error);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  // Lấy 5 đơn hàng mới nhất theo thời gian
  const recentOrders = ordersList
    .sort((a, b) => new Date(b.orderDate || b.createdAt) - new Date(a.orderDate || a.createdAt))
    .slice(0, 5);

  // Tính doanh thu theo ngày cho biểu đồ (7 ngày gần nhất hoặc custom date range)
  const revenueChartData = useMemo(() => {
    let daysToShow = [];
    
    // Nếu có date range được chọn
    if (dateRange.startDate && dateRange.endDate) {
      const start = new Date(dateRange.startDate);
      const end = new Date(dateRange.endDate);
      start.setHours(0, 0, 0, 0);
      end.setHours(0, 0, 0, 0);
      
      // Tạo mảng các ngày từ startDate đến endDate
      const current = new Date(start);
      while (current <= end) {
        daysToShow.push(new Date(current));
        current.setDate(current.getDate() + 1);
      }
    } else {
      // Mặc định hiển thị 7 ngày gần nhất
      const today = new Date();
      for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        date.setHours(0, 0, 0, 0);
        daysToShow.push(date);
      }
    }

    const labels = daysToShow.map(date => 
      date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: daysToShow.length > 31 ? '2-digit' : undefined })
    );

    const revenueByDay = daysToShow.map(date => {
      const dayOrders = completedOrders.filter(order => {
        const orderDate = new Date(order.createdAt || order.date);
        orderDate.setHours(0, 0, 0, 0);
        return orderDate.getTime() === date.getTime();
      });
      return dayOrders.reduce((sum, order) => sum + (order.total || 0), 0);
    });

    return {
      labels,
      datasets: [
        {
          label: 'Doanh thu (VNĐ)',
          data: revenueByDay,
          borderColor: 'rgb(75, 192, 192)',
          backgroundColor: 'rgba(75, 192, 192, 0.2)',
          tension: 0.4,
          fill: true
        }
      ]
    };
  }, [completedOrders, dateRange]);

  // Tính doanh thu theo tháng (12 tháng gần nhất)
  const monthlyRevenueData = useMemo(() => {
    const last12Months = [];
    const today = new Date();
    
    for (let i = 11; i >= 0; i--) {
      const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
      last12Months.push(date);
    }

    const labels = last12Months.map(date => 
      date.toLocaleDateString('vi-VN', { month: 'short', year: 'numeric' })
    );

    const revenueByMonth = last12Months.map(date => {
      const monthOrders = completedOrders.filter(order => {
        const orderDate = new Date(order.createdAt || order.date);
        return orderDate.getFullYear() === date.getFullYear() &&
               orderDate.getMonth() === date.getMonth();
      });
      return monthOrders.reduce((sum, order) => sum + (order.total || 0), 0);
    });

    return {
      labels,
      datasets: [
        {
          label: 'Doanh thu tháng (VNĐ)',
          data: revenueByMonth,
          borderColor: 'rgb(102, 126, 234)',
          backgroundColor: 'rgba(102, 126, 234, 0.2)',
          tension: 0.4,
          fill: true
        }
      ]
    };
  }, [completedOrders]);

  // Biểu đồ quỹ từ thiện theo tháng (12 tháng gần nhất) từ CharityFund database
  const charityChartData = useMemo(() => {
    const last12Months = [];
    const today = new Date();
    
    for (let i = 11; i >= 0; i--) {
      const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
      last12Months.push(date);
    }

    const labels = last12Months.map(date => 
      date.toLocaleDateString('vi-VN', { month: 'short', year: 'numeric' })
    );

    // Lấy từ charityContributions (CharityFund database) để chính xác
    const charityByMonth = last12Months.map(date => {
      const monthContributions = charityContributions.filter(contrib => {
        const contribDate = new Date(contrib.contributedAt || contrib.createdAt);
        return contribDate.getFullYear() === date.getFullYear() &&
               contribDate.getMonth() === date.getMonth();
      });
      // Lấy charityAmount từ database (đã tính sẵn 5%)
      const total = monthContributions.reduce((sum, contrib) => sum + (contrib.charityAmount || 0), 0);
      return total;
    });

    const totalCharity = charityByMonth.reduce((sum, val) => sum + val, 0);
    console.log('Charity data by month:', charityByMonth);
    console.log('Total charity in chart:', totalCharity);
    console.log('Total charity from API:', charityStats.totalFund);

    return {
      labels,
      datasets: [
        {
          label: 'Đóng góp từ thiện (VNĐ)',
          data: charityByMonth,
          borderColor: 'rgb(231, 76, 60)',
          backgroundColor: 'rgba(231, 76, 60, 0.2)',
          tension: 0.4,
          fill: true
        }
      ]
    };
  }, [charityContributions, charityStats]);

  // Biểu đồ quỹ từ thiện theo ngày (custom date range hoặc 7 ngày gần nhất)
  const charityDailyChartData = useMemo(() => {
    let daysToShow = [];
    
    // Nếu có date range được chọn
    if (dateRange.startDate && dateRange.endDate) {
      const start = new Date(dateRange.startDate);
      const end = new Date(dateRange.endDate);
      start.setHours(0, 0, 0, 0);
      end.setHours(0, 0, 0, 0);
      
      // Tạo mảng các ngày từ startDate đến endDate
      const current = new Date(start);
      while (current <= end) {
        daysToShow.push(new Date(current));
        current.setDate(current.getDate() + 1);
      }
    } else {
      // Mặc định hiển thị 7 ngày gần nhất
      const today = new Date();
      for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        date.setHours(0, 0, 0, 0);
        daysToShow.push(date);
      }
    }

    const labels = daysToShow.map(date => 
      date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: daysToShow.length > 31 ? '2-digit' : undefined })
    );

    const charityByDay = daysToShow.map(date => {
      const dayContributions = charityContributions.filter(contrib => {
        const contribDate = new Date(contrib.contributedAt || contrib.createdAt);
        contribDate.setHours(0, 0, 0, 0);
        return contribDate.getTime() === date.getTime();
      });
      return dayContributions.reduce((sum, contrib) => sum + (contrib.charityAmount || 0), 0);
    });

    return {
      labels,
      datasets: [
        {
          label: 'Đóng góp từ thiện (VNĐ)',
          data: charityByDay,
          borderColor: 'rgb(231, 76, 60)',
          backgroundColor: 'rgba(231, 76, 60, 0.2)',
          tension: 0.4,
          fill: true
        }
      ]
    };
  }, [charityContributions, dateRange]);

  const dailyChartTitle = dateRange.startDate && dateRange.endDate 
    ? `Doanh thu từ ${new Date(dateRange.startDate).toLocaleDateString('vi-VN')} đến ${new Date(dateRange.endDate).toLocaleDateString('vi-VN')}`
    : 'Doanh thu 7 ngày gần đây';

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: dailyChartTitle
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return formatPrice(context.parsed.y);
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return new Intl.NumberFormat('vi-VN').format(value) + 'đ';
          }
        }
      }
    }
  };

  const charityDailyChartTitle = dateRange.startDate && dateRange.endDate 
    ? `Quỹ từ thiện từ ${new Date(dateRange.startDate).toLocaleDateString('vi-VN')} đến ${new Date(dateRange.endDate).toLocaleDateString('vi-VN')}`
    : 'Quỹ từ thiện 7 ngày gần đây (5% mỗi đơn)';

  const charityDailyChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: charityDailyChartTitle
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return formatPrice(context.parsed.y);
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return new Intl.NumberFormat('vi-VN').format(value) + 'đ';
          }
        }
      }
    }
  };

  const charityChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Quỹ từ thiện 12 tháng gần đây (5% mỗi đơn)'
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return formatPrice(context.parsed.y);
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return new Intl.NumberFormat('vi-VN').format(value) + 'đ';
          }
        }
      }
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard Admin</h1>
        <p>Chào mừng bạn đến với trang quản trị</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#667eea' }}>
            <Package size={32} />
          </div>
          <div className="stat-info">
            <h3>Tổng sản phẩm</h3>
            <p className="stat-value">{totalProducts}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#f39c12' }}>
            <ShoppingCart size={32} />
          </div>
          <div className="stat-info">
            <h3>Đơn hàng</h3>
            <p className="stat-value">{totalOrders}</p>
            <span className="stat-badge">{pendingOrders} đang xử lý</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#27ae60' }}>
            <DollarSign size={32} />
          </div>
          <div className="stat-info">
            <h3>Doanh thu</h3>
            <p className="stat-value">{formatPrice(totalRevenue)}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#e74c3c' }}>
            <TrendingUp size={32} />
          </div>
          <div className="stat-info">
            <h3>Trung bình đơn</h3>
            <p className="stat-value">
              {completedOrders.length > 0 ? formatPrice(totalRevenue / completedOrders.length) : formatPrice(0)}
            </p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#9b59b6' }}>
            <Users size={32} />
          </div>
          <div className="stat-info">
            <h3>Người dùng</h3>
            <p className="stat-value">{totalUsers}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#3498db' }}>
            <MessageSquare size={32} />
          </div>
          <div className="stat-info">
            <h3>Tin nhắn</h3>
            <p className="stat-value">{chatStats.totalMessages}</p>
            {chatStats.unreadCount > 0 && (
              <span className="stat-badge unread">{chatStats.unreadCount} chưa đọc</span>
            )}
          </div>
        </div>

        <div className="stat-card charity-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)' }}>
            <Heart size={32} />
          </div>
          <div className="stat-info">
            <h3>💝 Quỹ Từ Thiện</h3>
            <p className="stat-value">{formatPrice(charityStats.totalFund)}</p>
            <span className="stat-badge charity-badge">{charityStats.totalContributions} đóng góp (5% mỗi đơn)</span>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        {/* Date Range Picker */}
        <div className="date-range-section">
          <div className="date-range-header">
            <h2>📅 Chọn Khoảng Thời Gian</h2>
            <p>Xem doanh thu và quỹ từ thiện theo ngày trong khoảng thời gian bạn chọn</p>
          </div>
          <div className="date-range-picker">
            <div className="date-input-group">
              <label htmlFor="startDate">Từ ngày:</label>
              <input
                type="date"
                id="startDate"
                value={dateRange.startDate}
                onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
              />
            </div>
            <div className="date-input-group">
              <label htmlFor="endDate">Đến ngày:</label>
              <input
                type="date"
                id="endDate"
                value={dateRange.endDate}
                onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
                min={dateRange.startDate}
              />
            </div>
            <button 
              className="reset-date-btn"
              onClick={() => setDateRange({ startDate: '', endDate: '' })}
            >
              Đặt lại
            </button>
          </div>
        </div>

        {/* Revenue Charts Grid */}
        <div className="charts-grid">
          <div className="revenue-chart-section">
            <h2>📊 Doanh Thu Theo Ngày</h2>
            <div className="chart-container" style={{ height: '300px' }}>
              <Line data={revenueChartData} options={chartOptions} />
            </div>
          </div>

          <div className="revenue-chart-section">
            <h2>💝 Quỹ Từ Thiện Theo Ngày</h2>
            <div className="chart-container" style={{ height: '300px' }}>
              <Line data={charityDailyChartData} options={charityDailyChartOptions} />
            </div>
          </div>

          <div className="revenue-chart-section">
            <h2>📈 Doanh Thu Theo Tháng (12 Tháng)</h2>
            <div className="chart-container" style={{ height: '300px' }}>
              <Line data={monthlyRevenueData} options={chartOptions} />
            </div>
          </div>

          <div className="revenue-chart-section">
            <h2>💝 Quỹ Từ Thiện Theo Tháng (12 Tháng)</h2>
            <div className="chart-container" style={{ height: '300px' }}>
              <Line data={charityChartData} options={charityChartOptions} />
            </div>
          </div>
        </div>

        {/* Charity Fund Table */}
        {charityStats.contributions && charityStats.contributions.length > 0 && (
          <div className="charity-table-section">
            <div className="section-header">
              <h2>💝 Doanh Thu Quỹ Từ Thiện (5% mỗi đơn)</h2>
              <div className="charity-summary">
                <span className="charity-total">
                  Tổng quỹ: <strong>{formatPrice(charityStats.totalFund)}</strong>
                </span>
                <span className="charity-count">
                  {charityStats.totalContributions} đóng góp
                </span>
              </div>
            </div>
            <div className="charity-table">
              <table>
                <thead>
                  <tr>
                    <th>Mã đơn</th>
                    <th>Giá trị đơn hàng</th>
                    <th>Đóng góp (5%)</th>
                    <th>Ngày đóng góp</th>
                    <th>Ghi chú</th>
                  </tr>
                </thead>
                <tbody>
                  {charityStats.contributions.slice(0, 10).map(contribution => (
                    <tr key={contribution.id}>
                      <td>#{contribution.orderId}</td>
                      <td>{formatPrice(contribution.orderTotal)}</td>
                      <td className="charity-amount">{formatPrice(contribution.charityAmount)}</td>
                      <td>{new Date(contribution.contributedAt).toLocaleDateString('vi-VN', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}</td>
                      <td className="note-cell">{contribution.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="orders-and-actions">
          <div className="recent-orders">
            <div className="section-header">
              <h2>Đơn hàng gần đây</h2>
              <Link to="/admin/orders" className="view-all-link">Xem tất cả</Link>
            </div>

            {recentOrders.length > 0 ? (
              <div className="orders-table">
                <table>
                  <thead>
                    <tr>
                      <th>Mã đơn</th>
                      <th>Khách hàng</th>
                      <th>Tổng tiền</th>
                      <th>Trạng thái</th>
                      <th>Ngày đặt</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map(order => (
                      <tr key={order.id}>
                        <td>#{order.id}</td>
                        <td>{order.customerName || order.name}</td>
                        <td>{formatPrice(order.total || 0)}</td>
                        <td>
                          <span className={`status-badge ${order.status === 'Đang xử lý' ? 'pending' : 'completed'}`}>
                            {order.status}
                          </span>
                        </td>
                        <td>{new Date(order.createdAt || order.date).toLocaleDateString('vi-VN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="no-data">Chưa có đơn hàng nào</p>
            )}
          </div>

          <div className="quick-actions">
            <h2>Thao tác nhanh</h2>
            <div className="action-buttons">
              <Link to="/admin/products" className="action-btn">
                <Package size={24} />
                <span>Quản lý sản phẩm</span>
              </Link>
              <Link to="/admin/orders" className="action-btn">
                <ShoppingCart size={24} />
                <span>Quản lý đơn hàng</span>
              </Link>
              <Link to="/admin/users" className="action-btn">
                <Users size={24} />
                <span>Quản lý người dùng</span>
              </Link>
              <Link to="/admin/chat" className="action-btn">
                <MessageSquare size={24} />
                <span>Chat với khách hàng</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

