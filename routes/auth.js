const express = require('express');
const { signup, login, verifyToken, updateProfile, changePassword, exportData } = require('../controllers/authController');
const auth = require('../middleware/auth');
const router = express.Router();

// @route   POST /api/auth/signup
// @desc    Register user
// @access  Public
router.post('/signup', signup);

// @route   POST /api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', login);

// @route   GET /api/auth/verify
// @desc    Verify token and get user
// @access  Private
router.get('/verify', auth, verifyToken);

// @route   PUT /api/auth/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', auth, updateProfile);

// @route   PUT /api/auth/change-password
// @desc    Change user password
// @access  Private
router.put('/change-password', auth, changePassword);

// @route   GET /api/auth/export
// @desc    Export user data as CSV
// @access  Private
router.get('/export', auth, exportData);

module.exports = router;