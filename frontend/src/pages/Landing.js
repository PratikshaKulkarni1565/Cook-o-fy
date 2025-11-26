import React, { useState } from 'react';
import Login from './Login';

function Landing({ setUser }) {
  const [showLogin, setShowLogin] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const foodImages = [
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800',
    'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800',
    'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800',
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800'
  ];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % foodImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [foodImages.length]);

  if (showLogin) {
    return <Login setUser={setUser} isSignup={isSignup} />;
  }

  return (
    <div style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* Full-screen background carousel */}
      {foodImages.map((img, index) => (
        <div
          key={index}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: currentImage === index ? 1 : 0,
            transition: 'opacity 1.5s ease-in-out',
            zIndex: 0
          }}
        >
          <img
            src={img}
            alt={`Food ${index + 1}`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)' }} />
        </div>
      ))}

      {/* Navigation dots */}
      <div style={{ position: 'fixed', bottom: '30px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '12px', zIndex: 10 }}>
        {foodImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImage(index)}
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '50%',
              border: '2px solid white',
              background: currentImage === index ? 'white' : 'transparent',
              cursor: 'pointer',
              padding: 0,
              boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
            }}
          />
        ))}
      </div>

      {/* Content overlay */}
      <div className="container" style={{ position: 'relative', zIndex: 1, padding: '60px 20px', textAlign: 'center' }}>

        <h1 style={{ fontSize: '4rem', color: 'white', marginBottom: '20px', fontWeight: 'bold' }}>
          🍳 Cook-o-fy
        </h1>
        <p style={{ fontSize: '1.5rem', color: 'white', marginBottom: '50px', maxWidth: '600px', margin: '0 auto 50px' }}>
          Your ultimate destination for delicious recipes, cooking inspiration, and culinary adventures
        </p>

        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '80px' }}>
          <button 
            onClick={() => { setIsSignup(false); setShowLogin(true); }}
            style={{
              background: 'white',
              color: '#588157',
              border: 'none',
              padding: '15px 40px',
              fontSize: '1.2rem',
              borderRadius: '30px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Login
          </button>
          <button 
            onClick={() => { setIsSignup(true); setShowLogin(true); }}
            style={{
              background: '#344e41',
              color: 'white',
              border: '2px solid white',
              padding: '15px 40px',
              fontSize: '1.2rem',
              borderRadius: '30px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Sign Up
          </button>
        </div>

        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ color: 'white', marginBottom: '40px', fontSize: '2rem' }}>Why Choose Cook-o-fy?</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
            <div style={{ background: 'rgba(255,255,255,0.9)', padding: '30px', borderRadius: '15px' }}>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>🔍</div>
              <h3 style={{ color: '#344e41', marginBottom: '10px' }}>Easy Search</h3>
              <p style={{ color: '#666' }}>Find recipes by name, category, or ingredients you have at home</p>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.9)', padding: '30px', borderRadius: '15px' }}>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>❤️</div>
              <h3 style={{ color: '#344e41', marginBottom: '10px' }}>Save Favorites</h3>
              <p style={{ color: '#666' }}>Like, save, and organize your favorite recipes in one place</p>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.9)', padding: '30px', borderRadius: '15px' }}>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>📱</div>
              <h3 style={{ color: '#344e41', marginBottom: '10px' }}>Mobile Friendly</h3>
              <p style={{ color: '#666' }}>Access recipes anywhere, anytime on any device</p>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.9)', padding: '30px', borderRadius: '15px' }}>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>🍽️</div>
              <h3 style={{ color: '#344e41', marginBottom: '10px' }}>Diverse Categories</h3>
              <p style={{ color: '#666' }}>Quick meals, healthy options, desserts, and more</p>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.9)', padding: '30px', borderRadius: '15px' }}>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>📊</div>
              <h3 style={{ color: '#344e41', marginBottom: '10px' }}>Nutrition Info</h3>
              <p style={{ color: '#666' }}>Detailed nutritional information for every recipe</p>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.9)', padding: '30px', borderRadius: '15px' }}>
              <div style={{ fontSize: '3rem', marginBottom: '15px' }}>🔗</div>
              <h3 style={{ color: '#344e41', marginBottom: '10px' }}>Share Recipes</h3>
              <p style={{ color: '#666' }}>Share your favorite recipes with friends and family</p>
            </div>
          </div>
        </div>



        <div style={{ marginTop: '60px', padding: '40px', background: 'rgba(255,255,255,0.1)', borderRadius: '15px', maxWidth: '800px', margin: '60px auto 0' }}>
          <h3 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '15px' }}>Ready to Start Cooking?</h3>
          <p style={{ color: 'white', marginBottom: '25px' }}>Join thousands of home cooks discovering amazing recipes every day</p>
          <button 
            onClick={() => { setIsSignup(true); setShowLogin(true); }}
            style={{
              background: 'white',
              color: '#588157',
              border: 'none',
              padding: '15px 50px',
              fontSize: '1.2rem',
              borderRadius: '30px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Get Started Free
          </button>
        </div>

        <div style={{ marginTop: '60px', color: 'white', fontSize: '0.9rem' }}>
          <p>🍕 Pizza • 🍔 Burgers • 🍰 Desserts • 🥗 Salads • 🍜 Pasta • 🍱 Asian Cuisine</p>
        </div>
      </div>
    </div>
  );
}

export default Landing;
