import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

function RecipeDetail({ addToFavorites }) {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) setUser(JSON.parse(savedUser));
    
    fetch(`http://localhost:5000/api/recipes/${id}`)
      .then(res => res.json())
      .then(data => setRecipe(data))
      .catch(err => console.error('Error fetching recipe:', err));
  }, [id]);

  const handleLike = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/recipes/${id}/like`, {
        method: 'POST'
      });
      const data = await res.json();
      setRecipe({ ...recipe, likes: data.likes });
    } catch (error) {
      console.error('Error liking recipe:', error);
    }
  };

  const handleShare = async () => {
    try {
      await fetch(`http://localhost:5000/api/recipes/${id}/share`, {
        method: 'POST'
      });
      const shareUrl = `${window.location.origin}/recipe/${id}`;
      if (navigator.share) {
        await navigator.share({
          title: recipe.name,
          text: `Check out this recipe: ${recipe.name}`,
          url: shareUrl
        });
      } else {
        navigator.clipboard.writeText(shareUrl);
        alert('Recipe link copied to clipboard!');
      }
    } catch (error) {
      console.error('Error sharing recipe:', error);
    }
  };

  const handleSave = async () => {
    try {
      await fetch(`http://localhost:5000/api/users/${user.id}/saved`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipeId: recipe._id })
      });
      alert('Recipe saved!');
    } catch (error) {
      console.error('Error saving recipe:', error);
    }
  };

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

          <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
            <button 
              onClick={handleLike}
              style={{
                background: '#a3b18a',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '25px',
                cursor: 'pointer'
              }}
            >
              👍 Like ({recipe.likes || 0})
            </button>
            <button 
              onClick={() => addToFavorites(recipe)}
              style={{
                background: '#588157',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '25px',
                cursor: 'pointer'
              }}
            >
              ❤️ Favorite
            </button>
            <button 
              onClick={handleSave}
              style={{
                background: '#3a5a40',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '25px',
                cursor: 'pointer'
              }}
            >
              📌 Save
            </button>
            <button 
              onClick={handleShare}
              style={{
                background: '#344e41',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '25px',
                cursor: 'pointer'
              }}
            >
              🔗 Share
            </button>
          </div>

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