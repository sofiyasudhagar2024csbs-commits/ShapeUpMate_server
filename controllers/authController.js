const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// Signup
const signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await User.create({ name, email, password, role: role || 'user' });

    // Generate token
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = generateToken(user._id);

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Verify Token
const verifyToken = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        age: user.age,
        height: user.height,
        weight: user.weight,
        phone: user.phone,
        address: user.address,
        goals: user.goals,
        specialization: user.specialization,
        experience: user.experience,
        certification: user.certification
      }
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update Profile
const updateProfile = async (req, res) => {
  try {
    const { name, email, age, height, weight, phone, address, goals, specialization, experience, certification } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, email, age, height, weight, phone, address, goals, specialization, experience, certification },
      { new: true, runValidators: true }
    ).select('-password');
    
    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        age: user.age,
        height: user.height,
        weight: user.weight,
        phone: user.phone,
        address: user.address,
        goals: user.goals,
        specialization: user.specialization,
        experience: user.experience,
        certification: user.certification
      }
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Change Password
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    const isCurrentPasswordValid = await user.comparePassword(currentPassword);
    if (!isCurrentPasswordValid) {
      return res.status(400).json({ message: 'Current password is incorrect' });
    }
    
    user.password = newPassword;
    await user.save();
    
    res.json({ success: true, message: 'Password updated successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Export Data
const exportData = async (req, res) => {
  try {
    const Meal = require('../models/Meal');
    const Workout = require('../models/Workout');
    
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    const meals = await Meal.find({ userId: req.user.id }) || [];
    const workouts = await Workout.find({ userId: req.user.id }) || [];
    
    let csv = 'Name,Email,Role\n';
    csv += `${user.name},${user.email},${user.role}\n\n`;
    csv += 'Date,Type,Name,Calories\n';
    
    meals.forEach(meal => {
      csv += `${meal.date.toISOString().split('T')[0]},Meal,${meal.mealName},${meal.calories}\n`;
    });
    
    workouts.forEach(workout => {
      csv += `${workout.date.toISOString().split('T')[0]},Workout,${workout.workoutName},${workout.caloriesBurned}\n`;
    });
    
    res.setHeader('Content-Type', 'text/plain');
    res.send(csv);
  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { signup, login, verifyToken, updateProfile, changePassword, exportData };