const mongoose = require('mongoose');

const mealPlanSchema = new mongoose.Schema({
  mealType: { type: String, enum: ['breakfast', 'lunch', 'dinner', 'snack'], required: true },
  foods: [{
    name: { type: String, required: true },
    quantity: { type: String, required: true },
    calories: { type: Number, required: true }
  }],
  totalCalories: { type: Number, required: true }
});

const dietPlanSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  dailyCalorieTarget: { type: Number, required: true },
  meals: [mealPlanSchema],
  dietType: { type: String, enum: ['weight-loss', 'weight-gain', 'maintenance', 'muscle-gain'], default: 'maintenance' },
  duration: { type: Number, required: true }, // in days
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  assignedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });

module.exports = mongoose.model('DietPlan', dietPlanSchema);