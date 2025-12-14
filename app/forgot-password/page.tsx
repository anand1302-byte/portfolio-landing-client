'use client';

import { useState } from 'react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Reset request for:', email);
    setIsSubmitted(true);
  };

  return (
    <div className="login-container">
      <div className="login-card" style={{gridTemplateColumns: '1fr', maxWidth: '400px'}}>
        <div className="login-form-container">
          {!isSubmitted ? (
            <form className="login-form" onSubmit={handleSubmit}>
              <h2>Forgot Password</h2>
              <p className="subtitle">Enter your email to reset your password</p>
              
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  className="form-input"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              
              <button type="submit" className="login-button">
                Send Reset Link
              </button>
              
              <div className="change-password">
                Remember your password? <a href="/">Sign In</a>
              </div>
            </form>
          ) : (
            <div className="login-form">
              <h2>Check Your Email</h2>
              <p className="subtitle">We've sent a password reset link to {email}</p>
              <div className="change-password">
                <a href="/">Back to Sign In</a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}