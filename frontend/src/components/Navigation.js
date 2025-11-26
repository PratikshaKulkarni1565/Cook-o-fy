import React from 'react';
import { Link } from 'react-router-dom';

function Navigation({ user, onLogout }) {
  return (
    <nav className="nav">
      <div className="container">
        <div className="nav-content">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/search" className="nav-link">🔍 Search</Link>
          <Link to="/ingredient-search" className="nav-link">🥘 By Ingredients</Link>
          <Link to="/recipes/quick" className="nav-link">Quick</Link>
          <Link to="/recipes/cravings" className="nav-link">Cravings</Link>
          <Link to="/recipes/healthy" className="nav-link">Healthy</Link>
          <Link to="/recipes/desserts" className="nav-link">Desserts</Link>
          <Link to="/profile" className="nav-link">👤 Profile</Link>
          {user && user.role === 'admin' && (
            <>
              <Link to="/upload" className="nav-link">📤 Upload</Link>
              <Link to="/admin" className="nav-link">⚙️ Admin</Link>
            </>
          )}
          <span className="nav-link">Hi, {user.name}!</span>
          <button onClick={onLogout} className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>Logout</button>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;