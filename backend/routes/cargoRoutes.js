const express = require('express');
const router = express.Router();
const {
  createCargo,
  getAllCargo,
  getCargoById,
  updateCargo,
  deleteCargo
} = require('../controllers/cargoController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getAllCargo)
  .post(protect, createCargo);

router.route('/:id')
  .get(protect, getCargoById)
  .put(protect, updateCargo)
  .delete(protect, deleteCargo);

module.exports = router;