const mongoose = require('mongoose');

const clothingItemSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  category: { type: String, enum: ['top', 'bottom', 'shoes'], required: true },
  imageUrl: { type: String },
  color: { type: String },
  season: { type: String },
  occasion: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('ClothingItem', clothingItemSchema);
