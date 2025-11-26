const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const user = new User({ name, email, password: hashedPassword, role: role || 'user' });
    await user.save();
    
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'secret');
    res.status(201).json({ token, user: { id: user._id, name, email, role: user.role } });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    
    if (!user || !await bcrypt.compare(password, user.password)) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'secret');
    res.json({ token, user: { id: user._id, name: user.name, email, role: user.role } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add to favorites
router.post('/:userId/favorites', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user.favorites.includes(req.body.recipeId)) {
      user.favorites.push(req.body.recipeId);
      await user.save();
    }
    res.json({ message: 'Added to favorites' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Remove from favorites
router.delete('/:userId/favorites/:recipeId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    user.favorites = user.favorites.filter(id => id.toString() !== req.params.recipeId);
    await user.save();
    res.json({ message: 'Removed from favorites' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Save recipe
router.post('/:userId/saved', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user.savedRecipes.includes(req.body.recipeId)) {
      user.savedRecipes.push(req.body.recipeId);
      await user.save();
    }
    res.json({ message: 'Recipe saved' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Remove saved recipe
router.delete('/:userId/saved/:recipeId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    user.savedRecipes = user.savedRecipes.filter(id => id.toString() !== req.params.recipeId);
    await user.save();
    res.json({ message: 'Recipe unsaved' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user favorites and saved recipes
router.get('/:userId/recipes', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId)
      .populate('favorites')
      .populate('savedRecipes');
    res.json({ favorites: user.favorites, savedRecipes: user.savedRecipes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;