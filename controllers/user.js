const crypto = require('crypto');
const User = require('../models/User');

function hashPassword(password) {
    return crypto.createHmac('sha256', process.env.HASH_SECRET)
                 .update(password)
                 .digest('hex');
}

exports.registerGet = (req, res) => {
    res.render('register', { errors: [], firstName: '', lastName: '', email: '' });
};

exports.registerPost = async (req, res) => {
    const { firstName, lastName, email, password, confirmPassword } = req.body;
    let errors = [];

    if (!firstName || !lastName || !email || !password || !confirmPassword) {
        errors.push('Tous les champs sont obligatoires.');
    }

    if (password !== confirmPassword) {
        errors.push('Les mots de passe ne correspondent pas.');
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
    if (!passwordRegex.test(password)) {
        errors.push('Le mot de passe doit avoir 8 caractères minimum, 1 majuscule, 1 chiffre et 1 caractère spécial.');
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) errors.push('Un utilisateur avec cet email existe déjà.');

    if (errors.length > 0) {
        return res.render('register', { errors, firstName, lastName, email });
    }

    const newUser = new User({
        firstName,
        lastName,
        email,
        password: hashPassword(password)
    });

    await newUser.save();
    res.redirect('/login');
};

exports.loginGet = (req, res) => {
    res.render('login', { error: null });
};

exports.loginPost = async (req, res) => {
    const { email, password } = req.body;
    const hashedPassword = hashPassword(password);

    const user = await User.findOne({ email, password: hashedPassword });
    if (!user) {
        return res.render('login', { error: 'Email ou mot de passe incorrect.' });
    }

    req.session.user = { id: user._id, role: user.role, firstName: user.firstName };
    res.redirect('/dashboard');
};
