import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Key, CheckCircle, ArrowLeft } from 'lucide-react';
import authService from '../../services/authService';
import './Auth.css';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Enter email, 2: Enter code, 3: Enter new password
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Background images for slideshow
  const bgImages = [
    'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&h=1080&fit=crop'
  ];

  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prevIndex) => (prevIndex + 1) % bgImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [bgImages.length]);

  const handleSendCode = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await authService.forgotPassword(email);
      setSuccess(response.message || 'Mã xác nhận đã được gửi đến email của bạn!');
      setStep(2);
    } catch (err) {
      setError(err || 'Không thể gửi mã xác nhận. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authService.verifyResetToken(token);
      if (response.valid) {
        setSuccess('Mã xác nhận hợp lệ!');
        setStep(3);
      } else {
        setError('Mã xác nhận không hợp lệ hoặc đã hết hạn');
      }
    } catch (err) {
      setError(err || 'Mã xác nhận không hợp lệ');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (newPassword !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp');
      setLoading(false);
      return;
    }

    if (newPassword.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự');
      setLoading(false);
      return;
    }

    try {
      const response = await authService.resetPassword(token, newPassword);
      setSuccess(response.message || 'Đặt lại mật khẩu thành công!');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError(err || 'Không thể đặt lại mật khẩu. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    setError('');
    setLoading(true);

    try {
      await authService.forgotPassword(email);
      setSuccess('Mã xác nhận mới đã được gửi!');
    } catch (err) {
      setError(err || 'Không thể gửi lại mã. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Background slideshow */}
      <div className="auth-bg-slideshow">
        {bgImages.map((image, index) => (
          <div
            key={index}
            className={`auth-bg-slide ${index === currentBgIndex ? 'active' : ''}`}
            style={{ backgroundImage: `url(${image})` }}
          />
        ))}
      </div>
      <div className="auth-overlay" />
      
      <div className="auth-container">
        <div className="auth-card">
          <button className="back-btn" onClick={() => navigate('/login')}>
            <ArrowLeft size={20} />
            <span>Quay lại đăng nhập</span>
          </button>

          <div className="auth-header">
            <div className="auth-icon">
              <Key size={40} />
            </div>
            <h1>Quên Mật Khẩu</h1>
            <p>
              {step === 1 && 'Nhập email để nhận mã xác nhận'}
              {step === 2 && 'Nhập mã xác nhận đã gửi đến email'}
              {step === 3 && 'Nhập mật khẩu mới'}
            </p>
          </div>

        {/* Progress Bar */}
        <div className="progress-steps">
          <div className={`step ${step >= 1 ? 'active' : ''}`}>
            <div className="step-number">1</div>
            <div className="step-label">Email</div>
          </div>
          <div className="step-line"></div>
          <div className={`step ${step >= 2 ? 'active' : ''}`}>
            <div className="step-number">2</div>
            <div className="step-label">Mã xác nhận</div>
          </div>
          <div className="step-line"></div>
          <div className={`step ${step >= 3 ? 'active' : ''}`}>
            <div className="step-number">3</div>
            <div className="step-label">Mật khẩu mới</div>
          </div>
        </div>

        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        {success && (
          <div className="alert alert-success">
            {success}
          </div>
        )}

        {/* Step 1: Enter Email */}
        {step === 1 && (
          <form onSubmit={handleSendCode} className="auth-form">
            <div className="form-group">
              <label>
                <Mail size={18} />
                <span>Email đã đăng ký</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                required
                disabled={loading}
              />
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Đang gửi...' : 'Gửi mã xác nhận'}
            </button>
          </form>
        )}

        {/* Step 2: Enter Verification Code */}
        {step === 2 && (
          <form onSubmit={handleVerifyCode} className="auth-form">
            <div className="form-group">
              <label>
                <Key size={18} />
                <span>Mã xác nhận (6 số)</span>
              </label>
              <input
                type="text"
                value={token}
                onChange={(e) => setToken(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="123456"
                maxLength="6"
                required
                disabled={loading}
                className="code-input"
                style={{ fontSize: '1.5rem', letterSpacing: '0.5rem', textAlign: 'center' }}
              />
              <small>Mã có hiệu lực trong 15 phút</small>
            </div>

            <button type="submit" className="btn-primary" disabled={loading || token.length !== 6}>
              {loading ? 'Đang xác minh...' : 'Xác nhận'}
            </button>

            <button 
              type="button" 
              onClick={handleResendCode} 
              className="btn-link"
              disabled={loading}
            >
              Gửi lại mã
            </button>

            <button 
              type="button" 
              onClick={() => setStep(1)} 
              className="btn-link"
            >
              Đổi email khác
            </button>
          </form>
        )}

        {/* Step 3: Enter New Password */}
        {step === 3 && (
          <form onSubmit={handleResetPassword} className="auth-form">
            <div className="form-group">
              <label>
                <Key size={18} />
                <span>Mật khẩu mới</span>
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Ít nhất 6 ký tự"
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label>
                <CheckCircle size={18} />
                <span>Xác nhận mật khẩu mới</span>
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Nhập lại mật khẩu"
                required
                disabled={loading}
              />
            </div>

            {newPassword && confirmPassword && newPassword !== confirmPassword && (
              <small className="text-error">Mật khẩu xác nhận không khớp</small>
            )}

            <button 
              type="submit" 
              className="btn-primary" 
              disabled={loading || newPassword !== confirmPassword}
            >
              {loading ? 'Đang xử lý...' : 'Đặt lại mật khẩu'}
            </button>
          </form>
        )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;


