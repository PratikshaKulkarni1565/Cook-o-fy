import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function IngredientSearch() {
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [searched, setSearched] = useState(false);

  const availableIngredients = [
    'chicken', 'beef', 'eggs', 'milk', 'cheese', 'butter', 'flour', 'sugar',
    'tomatoes', 'onion', 'garlic', 'avocado', 'bread', 'pasta', 'rice',
    'broccoli', 'carrots', 'peppers', 'lettuce', 'cucumber', 'chocolate',
    'bacon', 'soy sauce', 'olive oil', 'lemon', 'quinoa', 'chickpeas',
    'kale', 'sweet potato', 'ground beef', 'taco shells', 'pancetta'
  ];

  const toggleIngredient = (ingredient) => {
    if (selectedIngredients.includes(ingredient)) {
      setSelectedIngredients(selectedIngredients.filter(i => i !== ingredient));
    } else {
      setSelectedIngredients([...selectedIngredients, ingredient]);
    }
  };

  const findRecipes = () => {
    fetch('http://localhost:5000/api/recipes')
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter(recipe => {
          const recipeIngredients = recipe.ingredients.join(' ').toLowerCase();
          return selectedIngredients.some(ing => recipeIngredients.includes(ing.toLowerCase()));
        });
        setRecipes(filtered);
        setSearched(true);
      })
      .catch(err => console.error('Error fetching recipes:', err));
  };

  return (
    <div style={{ background: 'url("https://images.unsplash.com/photo-1506368249639-73a05d6f6488?w=1920") center/cover fixed', minHeight: '100vh' }}>
      <header className="header" style={{ background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5))' }}>
        <div className="container">
          <h1>Find Recipes by Ingredients</h1>
          <p>Select ingredients you have available</p>
        </div>
      </header>

      <div className="container" style={{ padding: '40px 20px' }}>
        <div style={{ background: 'rgba(255,255,255,0.95)', padding: '30px', borderRadius: '15px', marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '20px', color: '#344e41' }}>Available Ingredients:</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
            {availableIngredients.map(ingredient => (
              <button
                key={ingredient}
                onClick={() => toggleIngredient(ingredient)}
                style={{
                  padding: '10px 20px',
                  background: selectedIngredients.includes(ingredient) ? '#588157' : '#e8f0ea',
                  color: selectedIngredients.includes(ingredient) ? 'white' : '#344e41',
                  border: '2px solid #a3b18a',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  transition: '0.3s'
                }}
              >
                {ingredient}
              </button>
            ))}
          </div>
          <button
            onClick={findRecipes}
            disabled={selectedIngredients.length === 0}
            style={{
              padding: '15px 40px',
              background: selectedIngredients.length > 0 ? '#a3b18a' : '#ccc',
              color: 'white',
              border: 'none',
              borderRadius: '25px',
              cursor: selectedIngredients.length > 0 ? 'pointer' : 'not-allowed',
              fontSize: '1rem',
              fontWeight: '600',
              width: '100%'
            }}
          >
            Find Recipes ({selectedIngredients.length} ingredients selected)
          </button>
        </div>

        {searched && (
          <div>
            <h2 style={{ textAlign: 'center', color: 'white', marginBottom: '30px', textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
              {recipes.length > 0 ? `Found ${recipes.length} recipe(s)` : 'No recipes found with selected ingredients'}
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

export default IngredientSearch;
