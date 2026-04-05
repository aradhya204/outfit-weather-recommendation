const express = require('express');
const router = express.Router();
const clothingController = require('../controllers/clothingController');
const auth = require('../middleware/authMiddleware');

router.post('/', auth, clothingController.addClothing);
router.get('/', auth, clothingController.getClothing);
router.put('/:id', auth, clothingController.updateClothing);
router.delete('/:id', auth, clothingController.deleteClothing);

module.exports = router;
