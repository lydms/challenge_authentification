const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middlewares/auth');
const { adminMiddleware } = require('../middlewares/admin');

router.get('/admin', authMiddleware, adminMiddleware, (req, res) => {
    res.render('admin', { user: req.session.user });
});

module.exports = router;
