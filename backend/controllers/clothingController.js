const ClothingItem = require('../models/ClothingItem');

exports.addClothing = async (req, res) => {
  try {
    const { name, category, imageUrl, color, season, occasion } = req.body;
    const newItem = new ClothingItem({
      user: req.user.id,
      name, category, imageUrl, color, season, occasion
    });
    await newItem.save();
    res.status(201).json(newItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getClothing = async (req, res) => {
  try {
    const items = await ClothingItem.find({ user: req.user.id });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateClothing = async (req, res) => {
  try {
    let item = await ClothingItem.findById(req.params.id);
    if (!item) return res.status(404).json({ msg: 'Item not found' });
    if (item.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    item = await ClothingItem.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteClothing = async (req, res) => {
  try {
    const item = await ClothingItem.findById(req.params.id);
    if (!item) return res.status(404).json({ msg: 'Item not found' });
    if (item.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

    await item.deleteOne();
    res.json({ msg: 'Item removed' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
