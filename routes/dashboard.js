const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middlewares/auth');

router.get('/dashboard', authMiddleware, (req, res) => {
    res.render('dashboard', { user: req.session.user });
});

module.exports = router;
