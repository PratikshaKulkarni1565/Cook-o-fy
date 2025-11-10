import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function UploadRecipe() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    category: 'quick',
    image: '',
    time: '',
    difficulty: 'Easy',
    servings: 1,
    ingredients: [''],
    instructions: [''],
    calories: '',
    protein: '',
    carbs: '',
    fat: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const recipe = {
      ...formData,
      nutrition: {
        calories: parseInt(formData.calories),
        protein: formData.protein,
        carbs: formData.carbs,
        fat: formData.fat
      },
      tags: [formData.category]
    };

    fetch('http://localhost:5000/api/recipes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(recipe)
    })
      .then(res => res.json())
      .then(() => {
        alert('Recipe uploaded successfully!');
        navigate('/');
      })
      .catch(err => console.error('Error uploading recipe:', err));
  };

  const addField = (field) => {
    setFormData({ ...formData, [field]: [...formData[field], ''] });
  };

  const updateField = (field, index, value) => {
    const updated = [...formData[field]];
    updated[index] = value;
    setFormData({ ...formData, [field]: updated });
  };

  return (
    <div style={{ background: 'url("https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=1920") center/cover fixed', minHeight: '100vh' }}>
      <header className="header" style={{ background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5))' }}>
        <div className="container">
          <h1>Upload Your Recipe</h1>
        </div>
      </header>

      <div className="container" style={{ padding: '40px 20px' }}>
        <form onSubmit={handleSubmit} style={{ background: 'rgba(255,255,255,0.95)', padding: '30px', borderRadius: '15px', maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Recipe Name</label>
            <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Category</label>
              <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}>
                <option value="quick">Quick</option>
                <option value="healthy">Healthy</option>
                <option value="cravings">Cravings</option>
                <option value="desserts">Desserts</option>
                <option value="breakfast">Breakfast</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Cooking Time</label>
              <input type="text" required placeholder="e.g., 30 min" value={formData.time} onChange={(e) => setFormData({ ...formData, time: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Difficulty</label>
              <select value={formData.difficulty} onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Servings</label>
              <input type="number" required value={formData.servings} onChange={(e) => setFormData({ ...formData, servings: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Image URL</label>
            <input type="text" required value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Ingredients</label>
            {formData.ingredients.map((ing, i) => (
              <input key={i} type="text" value={ing} onChange={(e) => updateField('ingredients', i, e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', marginBottom: '10px' }} />
            ))}
            <button type="button" onClick={() => addField('ingredients')} style={{ padding: '8px 16px', background: '#a3b18a', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>+ Add Ingredient</button>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Instructions</label>
            {formData.instructions.map((step, i) => (
              <textarea key={i} value={step} onChange={(e) => updateField('instructions', i, e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', marginBottom: '10px', minHeight: '60px' }} />
            ))}
            <button type="button" onClick={() => addField('instructions')} style={{ padding: '8px 16px', background: '#a3b18a', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>+ Add Step</button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '10px', marginBottom: '20px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Calories</label>
              <input type="number" value={formData.calories} onChange={(e) => setFormData({ ...formData, calories: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Protein</label>
              <input type="text" placeholder="e.g., 20g" value={formData.protein} onChange={(e) => setFormData({ ...formData, protein: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Carbs</label>
              <input type="text" placeholder="e.g., 30g" value={formData.carbs} onChange={(e) => setFormData({ ...formData, carbs: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Fat</label>
              <input type="text" placeholder="e.g., 10g" value={formData.fat} onChange={(e) => setFormData({ ...formData, fat: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
            </div>
          </div>

          <button type="submit" style={{ width: '100%', padding: '15px', background: '#588157', color: 'white', border: 'none', borderRadius: '25px', cursor: 'pointer', fontSize: '1.1rem', fontWeight: '600' }}>Upload Recipe</button>
        </form>
      </div>
    </div>
  );
}

export default UploadRecipe;
