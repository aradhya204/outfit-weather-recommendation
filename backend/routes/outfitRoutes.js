const express = require('express');
const router = express.Router();
const outfitController = require('../controllers/outfitController');
const auth = require('../middleware/authMiddleware');

router.post('/recommend', auth, outfitController.getRecommendation);
router.post('/', auth, outfitController.saveOutfit);
router.get('/', auth, outfitController.getOutfits);

module.exports = router;
