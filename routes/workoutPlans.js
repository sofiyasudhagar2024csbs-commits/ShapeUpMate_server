const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Workout plans route' });
});

module.exports = router;