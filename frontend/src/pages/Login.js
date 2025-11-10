import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loginType, setLoginType] = useState('user');
  const [isRegister, setIsRegister] = useState(false);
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

  return (
    <div className="container" style={{ padding: '60px 20px', textAlign: 'center' }}>
      <div style={{ maxWidth: '400px', margin: '0 auto', background: 'white', padding: '40px', borderRadius: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <h2 style={{ color: '#344e41', marginBottom: '30px' }}>{isRegister ? 'Register' : 'Login'} to Cook-o-fy</h2>
        
        {!isRegister && (
          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <button
              type="button"
              onClick={() => setLoginType('user')}
              style={{
                flex: 1,
                padding: '10px',
                background: loginType === 'user' ? '#588157' : '#e8f0ea',
                color: loginType === 'user' ? 'white' : '#344e41',
                border: '2px solid #a3b18a',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
            >
              User Login
            </button>
            <button
              type="button"
              onClick={() => setLoginType('admin')}
              style={{
                flex: 1,
                padding: '10px',
                background: loginType === 'admin' ? '#588157' : '#e8f0ea',
                color: loginType === 'admin' ? 'white' : '#344e41',
                border: '2px solid #a3b18a',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
            >
              Admin Login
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
              style={{
                width: '100%',
                padding: '12px',
                margin: '10px 0',
                border: '2px solid #a3b18a',
                borderRadius: '8px',
                fontSize: '1rem'
              }}
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '12px',
              margin: '10px 0',
              border: '2px solid #a3b18a',
              borderRadius: '8px',
              fontSize: '1rem'
            }}
          />
          
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '12px',
              margin: '10px 0',
              border: '2px solid #a3b18a',
              borderRadius: '8px',
              fontSize: '1rem'
            }}
          />
          
          <button
            type="submit"
            style={{
              width: '100%',
              background: '#a3b18a',
              color: 'white',
              border: 'none',
              padding: '12px',
              borderRadius: '8px',
              fontSize: '1rem',
              cursor: 'pointer',
              marginTop: '20px'
            }}
          >
            {isRegister ? 'Register' : 'Login'}
          </button>
        </form>
        
        <p style={{ marginTop: '20px', textAlign: 'center', color: '#666' }}>
          {isRegister ? 'Already have an account?' : "Don't have an account?"}
          <button
            onClick={() => setIsRegister(!isRegister)}
            style={{
              background: 'none',
              border: 'none',
              color: '#588157',
              cursor: 'pointer',
              fontWeight: '600',
              marginLeft: '5px',
              textDecoration: 'underline'
            }}
          >
            {isRegister ? 'Login' : 'Register'}
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;