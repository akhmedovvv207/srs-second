const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { authenticate, authorizeAdmin } = require('../middlewares/auth.middleware');

router.use(authenticate);

router.get('/me', (req, res) => res.json(req.user));

router.get('/', authorizeAdmin, async (req, res, next) => {
  try {
    const users = await User.find().select('-password -refreshToken');
    res.json(users);
  } catch (error) {
    next(error);
  }
});

module.exports = router;