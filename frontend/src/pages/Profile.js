import React, { useState, useEffect } from 'react';

function Profile() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({ favorites: [], savedRecipes: [] });

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      
      fetch(`http://localhost:5000/api/users/${userData.id}/recipes`)
        .then(res => res.json())
        .then(data => setStats(data))
        .catch(err => console.error('Error fetching user stats:', err));
    }
  }, []);

  if (!user) return <div>Loading...</div>;

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ color: '#344e41', marginBottom: '30px' }}>My Profile</h1>
        
        <div style={{ background: '#f8f9fa', padding: '30px', borderRadius: '15px', marginBottom: '30px' }}>
          <h2 style={{ color: '#344e41', marginBottom: '10px' }}>{user.name}</h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>{user.email}</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
            <div style={{ background: 'white', padding: '20px', borderRadius: '10px', textAlign: 'center' }}>
              <h3 style={{ fontSize: '2rem', color: '#a3b18a', margin: '0' }}>{stats.favorites?.length || 0}</h3>
              <p style={{ color: '#666', margin: '5px 0 0 0' }}>Favorites</p>
            </div>
            <div style={{ background: 'white', padding: '20px', borderRadius: '10px', textAlign: 'center' }}>
              <h3 style={{ fontSize: '2rem', color: '#588157', margin: '0' }}>{stats.savedRecipes?.length || 0}</h3>
              <p style={{ color: '#666', margin: '5px 0 0 0' }}>Saved Recipes</p>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ color: '#344e41', marginBottom: '15px' }}>Favorite Recipes</h3>
          <div style={{ display: 'grid', gap: '15px' }}>
            {stats.favorites?.map(recipe => (
              <div key={recipe._id} style={{ background: '#f8f9fa', padding: '15px', borderRadius: '10px', display: 'flex', gap: '15px' }}>
                <img src={recipe.image} alt={recipe.name} style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '10px' }} />
                <div>
                  <h4 style={{ margin: '0 0 5px 0', color: '#344e41' }}>{recipe.name}</h4>
                  <p style={{ margin: '0', color: '#666', fontSize: '0.9rem' }}>⏱️ {recipe.time} | 📊 {recipe.difficulty}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 style={{ color: '#344e41', marginBottom: '15px' }}>Saved Recipes</h3>
          <div style={{ display: 'grid', gap: '15px' }}>
            {stats.savedRecipes?.map(recipe => (
              <div key={recipe._id} style={{ background: '#f8f9fa', padding: '15px', borderRadius: '10px', display: 'flex', gap: '15px' }}>
                <img src={recipe.image} alt={recipe.name} style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '10px' }} />
                <div>
                  <h4 style={{ margin: '0 0 5px 0', color: '#344e41' }}>{recipe.name}</h4>
                  <p style={{ margin: '0', color: '#666', fontSize: '0.9rem' }}>⏱️ {recipe.time} | 📊 {recipe.difficulty}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
