exports.adminMiddleware = (req, res, next) => {
    if (req.session.user?.role !== 'admin') return res.redirect('/dashboard');
    next();
};
