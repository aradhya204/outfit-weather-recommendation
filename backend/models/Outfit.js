const mongoose = require('mongoose');

const outfitSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  items: [{ type: mongoose.Schema.Types.ObjectId, ref: 'ClothingItem' }],
  temperature: { type: String },
  weather: { type: String },
  occasion: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Outfit', outfitSchema);
