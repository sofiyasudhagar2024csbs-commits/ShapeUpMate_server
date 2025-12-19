const express = require('express');
const { createWorkout, getWorkouts, deleteWorkout } = require('../controllers/workoutController');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, createWorkout);
router.get('/', auth, getWorkouts);
router.delete('/:id', auth, deleteWorkout);

module.exports = router;