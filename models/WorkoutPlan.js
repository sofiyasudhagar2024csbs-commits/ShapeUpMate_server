const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sets: { type: Number, required: true },
  reps: { type: String, required: true },
  duration: { type: String },
  notes: { type: String }
});

const workoutPlanSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  exercises: [exerciseSchema],
  difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
  duration: { type: Number, required: true }, // in minutes
  targetMuscles: [{ type: String }],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  assignedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });

module.exports = mongoose.model('WorkoutPlan', workoutPlanSchema);