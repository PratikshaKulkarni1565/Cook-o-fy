import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const navigate = useNavigate();
  const [recipes, setRecipes] = useState([]);
  const [stats, setStats] = useState({ totalRecipes: 0, totalUsers: 0 });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || user.role !== 'admin') {
      alert('Access denied. Admin only.');
      navigate('/');
      return;
    }
    
    fetch('http://localhost:5000/api/recipes')
      .then(res => res.json())
      .then(data => {
        setRecipes(data);
        setStats({ ...stats, totalRecipes: data.length });
      });
  }, [navigate]);

  const deleteRecipe = (id) => {
    if (window.confirm('Delete this recipe?')) {
      fetch(`http://localhost:5000/api/recipes/${id}`, { method: 'DELETE' })
        .then(() => setRecipes(recipes.filter(r => r._id !== id)))
        .catch(err => console.error('Error deleting recipe:', err));
    }
  };

  const topCategories = recipes.reduce((acc, recipe) => {
    acc[recipe.category] = (acc[recipe.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div style={{ background: 'url("https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920") center/cover fixed', minHeight: '100vh' }}>
      <header className="header" style={{ background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5))' }}>
        <div className="container">
          <h1>Admin Dashboard</h1>
        </div>
      </header>

      <div className="container" style={{ padding: '40px 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          <div style={{ background: 'rgba(255,255,255,0.95)', padding: '30px', borderRadius: '15px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '3rem', color: '#588157', margin: '0' }}>{stats.totalRecipes}</h2>
            <p style={{ fontSize: '1.2rem', color: '#666', margin: '10px 0 0 0' }}>Total Recipes</p>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.95)', padding: '30px', borderRadius: '15px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '3rem', color: '#588157', margin: '0' }}>{stats.totalUsers}</h2>
            <p style={{ fontSize: '1.2rem', color: '#666', margin: '10px 0 0 0' }}>Total Users</p>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.95)', padding: '30px', borderRadius: '15px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '3rem', color: '#588157', margin: '0' }}>{Object.keys(topCategories).length}</h2>
            <p style={{ fontSize: '1.2rem', color: '#666', margin: '10px 0 0 0' }}>Categories</p>
          </div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.95)', padding: '30px', borderRadius: '15px', marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '20px', color: '#344e41' }}>Popular Categories</h3>
          {Object.entries(topCategories).map(([cat, count]) => (
            <div key={cat} style={{ marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: '600', textTransform: 'capitalize' }}>{cat}</span>
              <span style={{ background: '#a3b18a', color: 'white', padding: '5px 15px', borderRadius: '15px' }}>{count} recipes</span>
            </div>
          ))}
        </div>

        <div style={{ background: 'rgba(255,255,255,0.95)', padding: '30px', borderRadius: '15px' }}>
          <h3 style={{ marginBottom: '20px', color: '#344e41' }}>All Recipes</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #a3b18a' }}>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Name</th>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Category</th>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Time</th>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Difficulty</th>
                  <th style={{ padding: '10px', textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {recipes.map(recipe => (
                  <tr key={recipe._id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '10px' }}>{recipe.name}</td>
                    <td style={{ padding: '10px', textTransform: 'capitalize' }}>{recipe.category}</td>
                    <td style={{ padding: '10px' }}>{recipe.time}</td>
                    <td style={{ padding: '10px' }}>{recipe.difficulty}</td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>
                      <Link to={`/recipe/${recipe._id}`} style={{ marginRight: '10px', color: '#588157', textDecoration: 'none' }}>View</Link>
                      <button onClick={() => deleteRecipe(recipe._id)} style={{ background: '#dc3545', color: 'white', border: 'none', padding: '5px 15px', borderRadius: '5px', cursor: 'pointer' }}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
