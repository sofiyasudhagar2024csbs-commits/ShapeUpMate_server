const mongoose = require('mongoose');

const guidanceSchema = new mongoose.Schema({
  trainerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['meal', 'workout'], required: true },
  description: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Guidance', guidanceSchema);