import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(isLogin ? 'Login Success!' : 'Signup Success!');
    navigate('/');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f1f3f6',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{ display: 'flex', width: '100%', maxWidth: '800px', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
        {/* Left Panel */}
        <div style={{
          background: 'linear-gradient(135deg, #2874f0, #0f52ba)',
          padding: '40px',
          flex: 1,
          color: '#fff'
        }}>
          <h2 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '16px' }}>
            {isLogin ? 'Login' : 'Sign Up'}
          </h2>
          <p style={{ opacity: 0.85, fontSize: '14px', lineHeight: '1.6' }}>
            Get access to your Orders, Wishlist and Recommendations
          </p>
          <img src="https://via.placeholder.com/200x150" alt="login"
            style={{ marginTop: '32px', borderRadius: '8px', width: '100%' }} />
        </div>

        {/* Right Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ background: '#fff', padding: '40px', flex: 1 }}>
          {!isLogin && (
            <input
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              style={inputStyle} />
          )}
          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={inputStyle} />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            style={inputStyle} />

          <button onClick={handleSubmit} style={btnStyle}>
            {isLogin ? 'Login' : 'Sign Up'}
          </button>

          <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '14px', color: '#2874f0', cursor: 'pointer' }}
            onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'New to Flipkart? Create account' : 'Already have account? Login'}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

const inputStyle = {
  width: '100%', padding: '12px', marginBottom: '16px',
  border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px',
  outline: 'none', boxSizing: 'border-box'
};

const btnStyle = {
  width: '100%', padding: '12px', background: '#fb641b',
  color: '#fff', border: 'none', borderRadius: '4px',
  fontSize: '16px', fontWeight: '600', cursor: 'pointer'
};

export default Login;