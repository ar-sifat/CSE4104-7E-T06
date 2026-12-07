const express = require('express');
const { getProfile, updateProfile } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect); // login required

router.get('/', getProfile);
router.put('/', updateProfile);

module.exports = router;
