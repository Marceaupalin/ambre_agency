const express = require('express');
const router = express.Router();
const { getAllOffers, createOffer, updateOffer, deleteOffer } = require('../controllers/offersController');
const { authenticate } = require('../middleware/auth');

// All routes require authentication
router.use(authenticate);

router.get('/', getAllOffers);
router.post('/', createOffer);
router.put('/:id', updateOffer);
router.delete('/:id', deleteOffer);

module.exports = router;
