import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login({ setUser, isSignup = false }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loginType, setLoginType] = useState('user');
  const [isRegister, setIsRegister] = useState(isSignup);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isRegister ? '/api/users/register' : '/api/users/login';
    const payload = isRegister ? { name, email, password, role: 'user' } : { email, password };
    
    try {
      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const data = await response.json();
      if (response.ok) {
        if (!isRegister) {
          if (loginType === 'admin' && data.user.role !== 'admin') {
            alert('Access denied. Admin credentials required.');
            return;
          }
          if (loginType === 'user' && data.user.role === 'admin') {
            alert('Please use Admin Login.');
            return;
          }
        }
        setUser(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
        navigate('/');
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 16px',
    margin: '8px 0',
    border: '2px solid #ddd',
    borderRadius: '10px',
    fontSize: '1rem',
    transition: 'border 0.3s',
    outline: 'none'
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      backgroundImage: 'url(https://images.unsplash.com/photo-1495195134817-aeb325a55b65?w=1600)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      position: 'relative'
    }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)' }} />
      
      <button
        onClick={() => window.location.href = '/'}
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          background: 'rgba(255,255,255,0.9)',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '1rem',
          fontWeight: '600',
          color: '#344e41',
          zIndex: 2,
          boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
        }}
      >
        ← Back
      </button>

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '450px', width: '90%', background: 'rgba(255,255,255,0.95)', padding: '50px 40px', borderRadius: '20px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)' }}>
        <div style={{ textAlign: 'center', marginBottom: '35px' }}>
          <h1 style={{ fontSize: '2.5rem', color: '#344e41', margin: '0 0 10px 0' }}>🍳 Cook-o-fy</h1>
          <h2 style={{ color: '#588157', fontSize: '1.5rem', margin: 0 }}>{isRegister ? 'Create Account' : 'Welcome Back'}</h2>
          <p style={{ color: '#666', margin: '10px 0 0 0', fontSize: '0.95rem' }}>{isRegister ? 'Join our community of food lovers' : 'Login to continue your culinary journey'}</p>
        </div>
        
        {!isRegister && (
          <div style={{ display: 'flex', gap: '10px', marginBottom: '25px', background: '#f0f4f1', padding: '5px', borderRadius: '12px' }}>
            <button
              type="button"
              onClick={() => setLoginType('user')}
              style={{
                flex: 1,
                padding: '12px',
                background: loginType === 'user' ? '#588157' : 'transparent',
                color: loginType === 'user' ? 'white' : '#344e41',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '1rem',
                transition: 'all 0.3s',
                boxShadow: loginType === 'user' ? '0 2px 8px rgba(88,129,87,0.3)' : 'none'
              }}
            >
              👤 User
            </button>
            <button
              type="button"
              onClick={() => setLoginType('admin')}
              style={{
                flex: 1,
                padding: '12px',
                background: loginType === 'admin' ? '#588157' : 'transparent',
                color: loginType === 'admin' ? 'white' : '#344e41',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '1rem',
                transition: 'all 0.3s',
                boxShadow: loginType === 'admin' ? '0 2px 8px rgba(88,129,87,0.3)' : 'none'
              }}
            >
              ⚙️ Admin
            </button>
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          {isRegister && (
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={inputStyle}
              onFocus={(e) => e.target.style.border = '2px solid #588157'}
              onBlur={(e) => e.target.style.border = '2px solid #ddd'}
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={inputStyle}
            onFocus={(e) => e.target.style.border = '2px solid #588157'}
            onBlur={(e) => e.target.style.border = '2px solid #ddd'}
          />
          
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={inputStyle}
            onFocus={(e) => e.target.style.border = '2px solid #588157'}
            onBlur={(e) => e.target.style.border = '2px solid #ddd'}
          />
          
          <button
            type="submit"
            style={{
              width: '100%',
              background: 'linear-gradient(135deg, #588157 0%, #3a5a40 100%)',
              color: 'white',
              border: 'none',
              padding: '15px',
              borderRadius: '10px',
              fontSize: '1.1rem',
              cursor: 'pointer',
              marginTop: '25px',
              fontWeight: '600',
              boxShadow: '0 4px 15px rgba(88,129,87,0.3)',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
            {isRegister ? 'Register' : 'Login'}
          </button>
        </form>
        
        <div style={{ marginTop: '25px', textAlign: 'center', padding: '20px 0', borderTop: '1px solid #e0e0e0' }}>
          <p style={{ color: '#666', margin: '0 0 10px 0', fontSize: '0.95rem' }}>
            {isRegister ? 'Already have an account?' : "Don't have an account?"}
          </p>
          <button
            onClick={() => setIsRegister(!isRegister)}
            style={{
              background: 'none',
              border: '2px solid #588157',
              color: '#588157',
              cursor: 'pointer',
              fontWeight: '600',
              padding: '10px 30px',
              borderRadius: '8px',
              fontSize: '1rem',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#588157';
              e.target.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'none';
              e.target.style.color = '#588157';
            }}
          >
            {isRegister ? 'Login Here' : 'Create Account'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
