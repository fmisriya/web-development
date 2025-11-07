const express = require('express');
const Recipe = require('../models/Recipe');
const auth = require('../middleware/auth');

const router = express.Router();

// Create
router.post('/', auth, async (req, res) => {
  const { title, description, ingredients = [], steps = [], image } = req.body;
  if (!title || !description) return res.status(400).json({ message: 'Missing fields' });
  try {
    const recipe = new Recipe({
      title, description, ingredients, steps, image, author: req.user._id
    });
    await recipe.save();
    res.status(201).json(recipe);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// List
router.get('/', async (req, res) => {
  const recipes = await Recipe.find().populate('author', 'name').sort({ createdAt: -1 });
  res.json(recipes);
});

// Get single
router.get('/:id', async (req, res) => {
  const recipe = await Recipe.findById(req.params.id).populate('author', 'name');
  if (!recipe) return res.status(404).json({ message: 'Not found' });
  res.json(recipe);
});

// Update
router.put('/:id', auth, async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);
  if (!recipe) return res.status(404).json({ message: 'Not found' });
  if (!recipe.author.equals(req.user._id)) return res.status(403).json({ message: 'Forbidden' });

  Object.assign(recipe, req.body);
  await recipe.save();
  res.json(recipe);
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);
  if (!recipe) return res.status(404).json({ message: 'Not found' });
  if (!recipe.author.equals(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
  await recipe.deleteOne();
  res.json({ message: 'Deleted' });
});

module.exports = router;
