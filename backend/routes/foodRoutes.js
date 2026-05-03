const express = require('express');
const {
  getAllFoods,
  getFoodById,
  createFood,
  updateFood,
  deleteFood,
  getCategories,
} = require('../controllers/foodController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const upload = require('../middleware/upload');

const router = express.Router();

router.get('/categories', getCategories);
router.get('/', getAllFoods);
router.get('/:id', getFoodById);

router.post('/', auth, admin, upload.single('image'), createFood);
router.put('/:id', auth, admin, upload.single('image'), updateFood);
router.delete('/:id', auth, admin, deleteFood);

module.exports = router;
