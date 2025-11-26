import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import RecipeList from './pages/RecipeList';
import RecipeDetail from './pages/RecipeDetail';
import Login from './pages/Login';
import Search from './pages/Search';
import IngredientSearch from './pages/IngredientSearch';
import UploadRecipe from './pages/UploadRecipe';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import Landing from './pages/Landing';

function App() {
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedFavorites = localStorage.getItem('favorites');
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
    setLoading(false);
  }, []);

  if (loading) return <div>Loading...</div>;

  if (!user) {
    return (
      <Router>
        <Routes>
          <Route path="*" element={<Landing setUser={setUser} />} />
        </Routes>
      </Router>
    );
  }

  const addToFavorites = async (recipe) => {
    try {
      await fetch(`http://localhost:5000/api/users/${user.id}/favorites`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipeId: recipe._id })
      });
      const newFavorites = [...favorites, recipe];
      setFavorites(newFavorites);
      localStorage.setItem('favorites', JSON.stringify(newFavorites));
      alert('Added to favorites!');
    } catch (error) {
      console.error('Error adding to favorites:', error);
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <div className="App">
        <Navigation user={user} onLogout={handleLogout} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipes/:category" element={<RecipeList />} />
          <Route path="/recipe/:id" element={<RecipeDetail addToFavorites={addToFavorites} />} />
          <Route path="/search" element={<Search />} />
          <Route path="/ingredient-search" element={<IngredientSearch />} />
          <Route path="/upload" element={<UploadRecipe />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;