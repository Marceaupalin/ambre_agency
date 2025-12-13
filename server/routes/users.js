const express = require('express');
const router = express.Router();
const { getAllUsers, createUser, updateUser, deleteUser, addInteraction } = require('../controllers/usersController');
const { authenticate } = require('../middleware/auth');

// All routes require authentication
router.use(authenticate);

router.get('/', getAllUsers);
router.post('/', createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);
router.post('/:userId/interactions', addInteraction);

module.exports = router;
