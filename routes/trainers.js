const express = require('express');
const { 
  getTrainers, 
  assignTrainer, 
  getAssignedUsers, 
  createGuidance, 
  getUserProgress,
  getGuidance 
} = require('../controllers/trainerController');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, getTrainers);
router.post('/assign', auth, assignTrainer);
router.get('/users', auth, getAssignedUsers);
router.post('/guidance', auth, createGuidance);
router.get('/progress/:userId', auth, getUserProgress);
router.get('/guidance/me', auth, getGuidance);

module.exports = router;