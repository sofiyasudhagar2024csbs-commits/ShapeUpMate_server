const Workout = require('../models/Workout');

const createWorkout = async (req, res) => {
  try {
    const { workoutName, caloriesBurned, date } = req.body;
    const workout = await Workout.create({
      userId: req.user.id,
      workoutName,
      caloriesBurned,
      date: date || new Date()
    });
    res.status(201).json({ success: true, workout });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getWorkouts = async (req, res) => {
  try {
    const { date } = req.query;
    const query = { userId: req.user.id };
    
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query.date = { $gte: startDate, $lt: endDate };
    }
    
    const workouts = await Workout.find(query).sort({ date: -1 });
    res.json({ success: true, workouts });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteWorkout = async (req, res) => {
  try {
    const workout = await Workout.findOneAndDelete({ 
      _id: req.params.id, 
      userId: req.user.id 
    });
    
    if (!workout) {
      return res.status(404).json({ message: 'Workout not found' });
    }
    
    res.json({ success: true, message: 'Workout deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { createWorkout, getWorkouts, deleteWorkout };