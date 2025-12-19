const express = require('express');
const Meal = require('../models/Meal');
const auth = require('../middleware/auth');
const router = express.Router();

// Get all meals for user
router.get('/', auth, async (req, res) => {
  try {
    const { date } = req.query;
    const query = { userId: req.user.id };
    
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query.date = { $gte: startDate, $lt: endDate };
    }
    
    const meals = await Meal.find(query).sort({ date: -1 });
    res.json({ success: true, meals });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Create meal
router.post('/', auth, async (req, res) => {
  try {
    const { mealName, calories, date, mealType } = req.body;
    const meal = await Meal.create({
      userId: req.user.id,
      mealName,
      calories,
      date: date || new Date(),
      mealType: mealType || 'other'
    });
    res.status(201).json({ success: true, meal });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update meal
router.put('/:id', auth, async (req, res) => {
  try {
    const meal = await Meal.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );
    if (!meal) {
      return res.status(404).json({ message: 'Meal not found' });
    }
    res.json({ success: true, meal });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete meal
router.delete('/:id', auth, async (req, res) => {
  try {
    const meal = await Meal.findOneAndDelete({ 
      _id: req.params.id, 
      userId: req.user.id 
    });
    
    if (!meal) return res.status(404).json({ message: 'Meal not found' });
    res.json({ success: true, message: 'Meal deleted' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get user progress (for trainers)
router.get('/progress/:userId', auth, async (req, res) => {
  try {
    if (req.user.role !== 'trainer') {
      return res.status(403).json({ message: 'Only trainers can view user progress' });
    }
    
    const User = require('../models/User');
    const { userId } = req.params;
    const meals = await Meal.find({ userId }).sort({ date: -1 }).limit(30);
    const user = await User.findById(userId).select('name email');
    
    res.json({ user, meals });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;