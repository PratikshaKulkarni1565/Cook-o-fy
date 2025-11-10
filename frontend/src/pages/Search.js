import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Search() {
  const [searchTerm, setSearchTerm] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    if (searchTerm.trim()) {
      fetch(`http://localhost:5000/api/recipes?search=${searchTerm}`)
        .then(res => res.json())
        .then(data => {
          setRecipes(data);
          setSearched(true);
        })
        .catch(err => console.error('Error searching recipes:', err));
    }
  };

  return (
    <div style={{ background: 'url("https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1920") center/cover fixed', minHeight: '100vh' }}>
      <header className="header" style={{ background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5))' }}>
        <div className="container">
          <h1>Search Recipes</h1>
        </div>
      </header>

      <div className="container" style={{ padding: '40px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '40px' }}>
          <input
            type="text"
            placeholder="Search for recipes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            style={{
              padding: '15px 20px',
              border: '2px solid #a3b18a',
              borderRadius: '25px',
              width: '400px',
              maxWidth: '100%',
              fontSize: '1rem'
            }}
          />
          <button
            onClick={handleSearch}
            style={{
              padding: '15px 30px',
              background: '#a3b18a',
              color: 'white',
              border: 'none',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600'
            }}
          >
            Search
          </button>
        </div>

        {searched && (
          <div>
            <h2 style={{ textAlign: 'center', color: 'white', marginBottom: '30px', textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
              {recipes.length > 0 ? `Found ${recipes.length} recipe(s)` : 'No recipes found'}
            </h2>
            <div className="recipe-grid">
              {recipes.map((recipe) => (
                <Link key={recipe._id} to={`/recipe/${recipe._id}`} className="recipe-card">
                  <img src={recipe.image} alt={recipe.name} />
                  <div className="recipe-card-content">
                    <h3>{recipe.name}</h3>
                    <div className="recipe-meta">
                      <span>⏱️ {recipe.time}</span>
                      <span>📊 {recipe.difficulty}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Search;
