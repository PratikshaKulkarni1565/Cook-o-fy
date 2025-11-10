import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const categories = [
    {
      name: 'Quick Recipes',
      path: '/recipes/quick',
      emoji: '⚡',
      image: 'https://www.eatwell101.com/wp-content/uploads/2016/08/quick-easy-meal-recipes.jpg'
    },
    {
      name: 'Cravings',
      path: '/recipes/cravings',
      emoji: '🍕',
      image: 'https://i.pinimg.com/1200x/74/ee/ca/74eecaa0eba8dfdd6a57be18a71f22b0.jpg'
    },
    {
      name: 'Healthy Food',
      path: '/recipes/healthy',
      emoji: '🥗',
      image: 'https://cdn.loveandlemons.com/wp-content/uploads/2020/01/how-to-make-avocado-toast.jpg'
    },
    {
      name: 'Desserts',
      path: '/recipes/desserts',
      emoji: '🍩',
      image: 'https://i.pinimg.com/originals/20/af/d4/20afd481efb23e9c947e8450ede1718c.jpg'
    }
  ];

  return (
    <div style={{ background: 'url("https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920") center/cover fixed', minHeight: '100vh' }}>
      <header className="header" style={{ background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5))' }}>
        <div className="container">
          <h1>🍴 Cook-o-fy</h1>
          <p>Your pocket recipe guide – quick, tasty & fun!</p>
        </div>
      </header>

      <div className="container">
        <div className="recipe-grid">
          {categories.map((category) => (
            <Link key={category.name} to={category.path} className="recipe-card">
              <img src={category.image} alt={category.name} />
              <div className="recipe-card-content">
                <h3>{category.emoji} {category.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;