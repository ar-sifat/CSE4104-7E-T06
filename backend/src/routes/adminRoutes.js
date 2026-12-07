const express = require('express');
const { getUsers, updateUserStatus } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.use(protect, adminOnly); // login + admin role required

router.get('/users', getUsers);
router.put('/users/:id', updateUserStatus);

module.exports = router;
