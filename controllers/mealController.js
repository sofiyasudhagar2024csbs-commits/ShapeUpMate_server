const Meal = require('../models/Meal');

// Get meals for a user
const getMeals = async (req, res) => {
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
};

// Add meal
const addMeal = async (req, res) => {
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
};

// Update meal
const updateMeal = async (req, res) => {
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
};

// Delete meal
const deleteMeal = async (req, res) => {
  try {
    const meal = await Meal.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!meal) {
      return res.status(404).json({ message: 'Meal not found' });
    }
    res.json({ success: true, message: 'Meal deleted' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getMeals, addMeal, updateMeal, deleteMeal };