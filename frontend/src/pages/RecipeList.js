import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function RecipeList() {
  const { category } = useParams();
  const [recipes, setRecipes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const categoryBackgrounds = {
    quick: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1600',
    healthy: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1600',
    cravings: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1600',
    desserts: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1600',
    breakfast: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=1600'
  };

  useEffect(() => {
    fetch(`http://localhost:5000/api/recipes?category=${category}`)
      .then(res => res.json())
      .then(data => setRecipes(data))
      .catch(err => console.error('Error fetching recipes:', err));
  }, [category]);

  const filteredRecipes = recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ background: `url("${categoryBackgrounds[category]}") center/cover fixed`, minHeight: '100vh' }}>
      <header className="header" style={{ background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5))' }}>
        <div className="container">
          <h1>{category.charAt(0).toUpperCase() + category.slice(1)} Recipes</h1>
        </div>
      </header>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search recipes..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="container">
        <div className="recipe-grid">
          {filteredRecipes.map((recipe) => (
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
    </div>
  );
}

export default RecipeList;