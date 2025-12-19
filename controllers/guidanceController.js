const Guidance = require('../models/Guidance');
const TrainerAssignment = require('../models/TrainerAssignment');

// Get guidance for user
const getGuidance = async (req, res) => {
  try {
    const assignment = await TrainerAssignment.findOne({ userId: req.user.id });
    if (!assignment) {
      return res.json({ success: true, guidance: [] });
    }
    
    const guidance = await Guidance.find({ 
      userId: req.user.id,
      trainerId: assignment.trainerId 
    }).sort({ createdAt: -1 });
    
    res.json({ success: true, guidance });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Create guidance (trainer only)
const createGuidance = async (req, res) => {
  try {
    const { userId, type, description } = req.body;
    
    // Check if trainer is assigned to this user
    const assignment = await TrainerAssignment.findOne({ 
      userId, 
      trainerId: req.user.id 
    });
    
    if (!assignment) {
      return res.status(403).json({ message: 'Not authorized to guide this user' });
    }
    
    const guidance = await Guidance.create({
      trainerId: req.user.id,
      userId,
      type,
      description
    });
    
    res.status(201).json({ success: true, guidance });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getGuidance, createGuidance };