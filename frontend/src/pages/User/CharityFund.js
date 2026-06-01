import React, { useState, useEffect } from 'react';
import { Heart, TrendingUp, Users, DollarSign, Calendar } from 'lucide-react';
import charityService from '../../services/charityService';
import './CharityFund.css';

const CharityFund = () => {
  const [statistics, setStatistics] = useState({
    totalFund: 0,
    totalContributions: 0,
    contributions: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      setLoading(true);
      const data = await charityService.getStatistics();
      setStatistics(data);
    } catch (error) {
      console.error('Error loading charity statistics:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="charity-page">
        <div className="loading-spinner">
          <Heart className="heart-pulse" size={64} />
          <p>Đang tải...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="charity-page">
      {/* Hero Section */}
      <div className="charity-hero">
        <div className="charity-hero-content">
          <Heart className="hero-icon" size={80} />
          <h1>Quỹ Từ Thiện</h1>
          <p className="hero-subtitle">
            5% từ mỗi đơn hàng thành công được đóng góp cho quỹ từ thiện
          </p>
          <div className="hero-stats">
            <div className="hero-stat">
              <DollarSign size={24} />
              <span>{formatCurrency(statistics.totalFund)}</span>
              <small>Tổng quỹ</small>
            </div>
            <div className="hero-stat">
              <Users size={24} />
              <span>{statistics.totalContributions}</span>
              <small>Lượt đóng góp</small>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="charity-container">
        <div className="stats-grid">
          <div className="stat-card primary">
            <div className="stat-icon">
              <Heart size={32} />
            </div>
            <div className="stat-info">
              <h3>Tổng Quỹ Hiện Tại</h3>
              <p className="stat-value">{formatCurrency(statistics.totalFund)}</p>
              <span className="stat-label">Được đóng góp từ {statistics.totalContributions} đơn hàng</span>
            </div>
          </div>

          <div className="stat-card success">
            <div className="stat-icon">
              <TrendingUp size={32} />
            </div>
            <div className="stat-info">
              <h3>Tỷ Lệ Đóng Góp</h3>
              <p className="stat-value">5%</p>
              <span className="stat-label">Từ mỗi đơn hàng hoàn thành</span>
            </div>
          </div>

          <div className="stat-card info">
            <div className="stat-icon">
              <Users size={32} />
            </div>
            <div className="stat-info">
              <h3>Số Lượt Đóng Góp</h3>
              <p className="stat-value">{statistics.totalContributions}</p>
              <span className="stat-label">Đơn hàng đã hoàn thành</span>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="charity-about">
          <h2>💝 Về Quỹ Từ Thiện</h2>
          <div className="about-content">
            <p>
              Chúng tôi tin rằng kinh doanh không chỉ là lợi nhuận mà còn là trách nhiệm xã hội.
              Với mỗi đơn hàng thành công, chúng tôi tự động trích <strong>5%</strong> giá trị đơn hàng
              để đóng góp vào quỹ từ thiện.
            </p>
            <p>
              Số tiền này sẽ được sử dụng để hỗ trợ các hoạt động từ thiện, giúp đỡ những
              hoàn cảnh khó khăn trong cộng đồng.
            </p>
            <div className="impact-stats">
              <div className="impact-item">
                <span className="impact-number">{statistics.totalContributions}</span>
                <span className="impact-label">Đơn hàng đã đóng góp</span>
              </div>
              <div className="impact-item">
                <span className="impact-number">{formatCurrency(statistics.totalFund)}</span>
                <span className="impact-label">Tổng số tiền gây quỹ</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contributions History */}
        {statistics.contributions && statistics.contributions.length > 0 && (
          <div className="contributions-section">
            <h2>📊 Lịch Sử Đóng Góp ({statistics.contributions.length})</h2>
            <div className="contributions-list">
              {statistics.contributions.map((contribution) => (
                <div key={contribution.id} className="contribution-card">
                  <div className="contribution-header">
                    <div className="contribution-icon">
                      <Heart size={20} />
                    </div>
                    <div className="contribution-info">
                      <h4>Đơn hàng #{contribution.orderId}</h4>
                      <p className="contribution-date">
                        <Calendar size={14} />
                        {formatDateTime(contribution.contributedAt)}
                      </p>
                    </div>
                  </div>
                  <div className="contribution-details">
                    <div className="detail-row">
                      <span className="detail-label">Giá trị đơn hàng:</span>
                      <span className="detail-value">{formatCurrency(contribution.orderTotal)}</span>
                    </div>
                    <div className="detail-row highlight">
                      <span className="detail-label">Đóng góp (5%):</span>
                      <span className="detail-value primary">{formatCurrency(contribution.charityAmount)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="charity-cta">
          <div className="cta-content">
            <Heart size={48} className="cta-icon" />
            <h3>Mua Sắm & Lan Tỏa Yêu Thương</h3>
            <p>
              Mỗi sản phẩm bạn mua không chỉ mang lại giá trị cho bản thân,
              mà còn góp phần giúp đỡ cộng đồng. Cảm ơn bạn đã đồng hành cùng chúng tôi!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharityFund;



