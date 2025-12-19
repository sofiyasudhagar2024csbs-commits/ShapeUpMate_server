const User = require('../models/User');
const TrainerAssignment = require('../models/TrainerAssignment');
const Guidance = require('../models/Guidance');
const Meal = require('../models/Meal');
const Workout = require('../models/Workout');

const getTrainers = async (req, res) => {
  try {
    const trainers = await User.find({ role: 'trainer' }).select('-password');
    res.json(trainers);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const assignTrainer = async (req, res) => {
  try {
    const { trainerId } = req.body;
    
    const existingAssignment = await TrainerAssignment.findOne({ userId: req.user.id });
    if (existingAssignment) {
      existingAssignment.trainerId = trainerId;
      await existingAssignment.save();
    } else {
      await TrainerAssignment.create({ userId: req.user.id, trainerId });
    }
    
    res.json({ message: 'Trainer assigned successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getAssignedUsers = async (req, res) => {
  try {
    if (req.user.role !== 'trainer') {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    const assignments = await TrainerAssignment.find({ trainerId: req.user.id })
      .populate('userId', 'name email');
    res.json(assignments);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const createGuidance = async (req, res) => {
  try {
    if (req.user.role !== 'trainer') {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    const guidance = new Guidance({ ...req.body, trainerId: req.user.id });
    await guidance.save();
    res.status(201).json(guidance);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getUserProgress = async (req, res) => {
  try {
    if (req.user.role !== 'trainer') {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    const { userId } = req.params;
    
    const assignment = await TrainerAssignment.findOne({ 
      userId, 
      trainerId: req.user.id 
    });
    
    if (!assignment) {
      return res.status(403).json({ message: 'User not assigned to you' });
    }
    
    const [meals, workouts] = await Promise.all([
      Meal.find({ userId }).sort({ date: -1 }).limit(30),
      Workout.find({ userId }).sort({ date: -1 }).limit(30)
    ]);
    
    res.json({ meals, workouts });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getGuidance = async (req, res) => {
  try {
    const assignment = await TrainerAssignment.findOne({ userId: req.user.id });
    if (!assignment) {
      return res.json([]);
    }
    
    const guidance = await Guidance.find({ 
      userId: req.user.id,
      trainerId: assignment.trainerId 
    }).populate('trainerId', 'name');
    
    res.json(guidance);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { 
  getTrainers, 
  assignTrainer, 
  getAssignedUsers, 
  createGuidance, 
  getUserProgress,
  getGuidance 
};