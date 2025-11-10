import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

function RecipeDetail({ addToFavorites }) {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/recipes/${id}`)
      .then(res => res.json())
      .then(data => setRecipe(data))
      .catch(err => console.error('Error fetching recipe:', err));
  }, [id]);

  if (!recipe) return <div>Loading...</div>;

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <img 
          src={recipe.image} 
          alt={recipe.name}
          style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '15px' }}
        />
        
        <div style={{ padding: '30px 0' }}>
          <h1 style={{ fontSize: '2.5rem', color: '#344e41', marginBottom: '20px' }}>{recipe.name}</h1>
          
          <div className="recipe-meta" style={{ marginBottom: '30px', fontSize: '1.1rem' }}>
            <span>⏱️ {recipe.time}</span>
            <span>📊 {recipe.difficulty}</span>
            <span>👥 {recipe.servings} serving</span>
          </div>

          <button 
            onClick={() => addToFavorites(recipe)}
            style={{
              background: '#a3b18a',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '25px',
              cursor: 'pointer',
              marginBottom: '30px'
            }}
          >
            ❤️ Add to Favorites
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginBottom: '30px' }}>
            <div>
              <h3 style={{ color: '#344e41', marginBottom: '15px' }}>Ingredients</h3>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>
                    • {ingredient}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 style={{ color: '#344e41', marginBottom: '15px' }}>Nutrition (per serving)</h3>
              <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '10px' }}>
                <p><strong>Calories:</strong> {recipe.nutrition.calories}</p>
                <p><strong>Protein:</strong> {recipe.nutrition.protein}</p>
                <p><strong>Carbs:</strong> {recipe.nutrition.carbs}</p>
                <p><strong>Fat:</strong> {recipe.nutrition.fat}</p>
              </div>
            </div>
          </div>

          <div>
            <h3 style={{ color: '#344e41', marginBottom: '15px' }}>Instructions</h3>
            <ol style={{ padding: '0 0 0 20px' }}>
              {recipe.instructions.map((step, index) => (
                <li key={index} style={{ padding: '10px 0', fontSize: '1.1rem' }}>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div style={{ marginTop: '30px' }}>
            <h3 style={{ color: '#344e41', marginBottom: '15px' }}>Tags</h3>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {recipe.tags.map((tag, index) => (
                <span 
                  key={index}
                  style={{
                    background: '#a3b18a',
                    color: 'white',
                    padding: '5px 15px',
                    borderRadius: '15px',
                    fontSize: '0.9rem'
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetail;