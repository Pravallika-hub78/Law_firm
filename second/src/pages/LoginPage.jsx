import React, { useState, useEffect } from 'react';

import '../styles/Login.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [resetEmail, setResetEmail] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [showErrorAlert, setShowErrorAlert] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isResetLoading, setIsResetLoading] = useState(false);
  const [showDemoHint, setShowDemoHint] = useState(false);

  // Demo credentials
  const validCredentials = {
    'admin@lawfirm.com': 'admin123',
    'partner@lawfirm.com': 'partner123',
    'associate@lawfirm.com': 'associate123'
  };

  // Show demo hint after component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowDemoHint(true);
    }, 2000);

    // Log demo credentials
    console.log('%c Demo Credentials', 'background: #d4af37; color: #1a1a2e; font-size: 16px; font-weight: bold; padding: 10px;');
    console.log('Email: admin@lawfirm.com | Password: admin123');
    console.log('Email: partner@lawfirm.com | Password: partner123');
    console.log('Email: associate@lawfirm.com | Password: associate123');

    return () => clearTimeout(timer);
  }, []);

  // Auto-hide alerts
  useEffect(() => {
    if (showSuccessAlert) {
      const timer = setTimeout(() => setShowSuccessAlert(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [showSuccessAlert]);

  useEffect(() => {
    if (showErrorAlert) {
      const timer = setTimeout(() => setShowErrorAlert(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [showErrorAlert]);

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Hide previous alerts
    setShowSuccessAlert(false);
    setShowErrorAlert(false);
    
    // Show loading state
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      // Check credentials
      if (validCredentials[email] && validCredentials[email] === password) {
        // Success - redirect to dashboard
        setSuccessMessage('Login successful! Redirecting to dashboard...');
        setShowSuccessAlert(true);
        
        setTimeout(() => {
          // Store user info in sessionStorage
          sessionStorage.setItem('userEmail', email);
          sessionStorage.setItem('isLoggedIn', 'true');
          
          // Redirect to dashboard
          window.location.href = '/dashboard';
        }, 1500);
      } else {
        // Error
        setIsLoading(false);
        
        if (!validCredentials[email]) {
          setErrorMessage('Email address not found.');
        } else {
          setErrorMessage('Incorrect password. Please try again.');
        }
        setShowErrorAlert(true);
      }
    }, 1500);
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    
    // Show loading state
    setIsResetLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsResetLoading(false);
      
      // Close modal
      setShowModal(false);
      
      // Show success message
      setShowErrorAlert(false);
      setSuccessMessage(`Password reset link sent to ${resetEmail}. Please check your inbox.`);
      setShowSuccessAlert(true);
      
      // Reset form
      setResetEmail('');
    }, 1500);
  };

  const handleModalClose = (e) => {
    if (e.target.classList.contains('modal') || e.target.classList.contains('modal-close')) {
      setShowModal(false);
    }
  };

  return (
    <div className="login-page">
      {/* Background Decorations */}
      <div className="bg-decoration bg-decoration-1"></div>
      <div className="bg-decoration bg-decoration-2"></div>
      <div className="bg-decoration bg-decoration-3"></div>

      {/* Demo Hint */}
      {showDemoHint && (
        <div className="demo-hint">
          <strong style={{ display: 'block', marginBottom: '8px' }}>Demo Credentials:</strong>
          📧 admin@lawfirm.com<br />
          🔒 admin123<br />
          <button onClick={() => setShowDemoHint(false)}>Got it!</button>
        </div>
      )}

      {/* Login Container */}
      <div className="login-container">
        {/* Left Panel - Branding */}
        <div className="branding-panel">
          <div className="logo-section">
            <div className="logo-icon-large">⚖</div>
            <h1 className="brand-title">LawFirm CMS</h1>
            <p className="brand-subtitle">
              Professional Case Management System with AI-Powered Legal Assistance
            </p>
          </div>

          <ul className="features-list">
            <li className="feature-item">
              <div className="feature-icon">📁</div>
              <div className="feature-text">Centralized case management and document tracking</div>
            </li>
            <li className="feature-item">
              <div className="feature-icon">🤖</div>
              <div className="feature-text">AI-powered legal drafting and research assistant</div>
            </li>
            <li className="feature-item">
              <div className="feature-icon">📅</div>
              <div className="feature-text">Automated hearing reminders and calendar sync</div>
            </li>
          </ul>
        </div>

        {/* Right Panel - Login Form */}
        <div className="form-panel">
          <div className="form-header">
            <h2 className="form-title">Welcome</h2>
            <p className="form-subtitle">Please sign in to access your account</p>
          </div>

          {/* Alert Messages */}
          {showSuccessAlert && (
            <div className="alert alert-success show">
              <strong>Success!</strong> {successMessage}
            </div>
          )}
          
          {showErrorAlert && (
            <div className="alert alert-error show">
              <strong>Error!</strong> {errorMessage}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <div className="input-icon-wrapper">
                <span className="input-icon">📧</span>
                <input
                  type="email"
                  id="email"
                  className="form-input"
                  placeholder="partner@lawfirm.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">Password</label>
              <div className="input-icon-wrapper">
                <span className="input-icon">🔒</span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  className="form-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '👁️‍🗨️' : '👁️'}
                </button>
              </div>
            </div>

            <div className="form-options">
              <div className="checkbox-wrapper">
                <input
                  type="checkbox"
                  id="remember"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <label htmlFor="remember" className="checkbox-label">Remember me</label>
              </div>
              <a
                href="#"
                className="forgot-password"
                onClick={(e) => {
                  e.preventDefault();
                  setShowModal(true);
                }}
              >
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className={`btn btn-primary ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner"></span> Signing In...
                </>
              ) : (
                'Sign In'
              )}
            </button>

            <div className="divider">
              <span className="divider-text">New to the platform?</span>
            </div>

            <button type="button" className="btn btn-secondary">
              Contact Administrator
            </button>
          </form>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showModal && (
        <div className="modal show" onClick={handleModalClose}>
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">Reset Password</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <p className="modal-text">
                Enter your email address and we'll send you instructions to reset your password.
              </p>
              <form onSubmit={handleForgotPassword}>
                <div className="form-group">
                  <label htmlFor="resetEmail" className="form-label">Email Address</label>
                  <div className="input-icon-wrapper">
                    <span className="input-icon">📧</span>
                    <input
                      type="email"
                      id="resetEmail"
                      className="form-input"
                      placeholder="partner@lawfirm.com"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className={`btn btn-primary ${isResetLoading ? 'loading' : ''}`}
                  disabled={isResetLoading}
                >
                  {isResetLoading ? (
                    <>
                      <span className="spinner"></span> Sending...
                    </>
                  ) : (
                    'Send Reset Link'
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;