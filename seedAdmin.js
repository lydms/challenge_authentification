require('dotenv').config();
const mongoose = require('mongoose');
const crypto = require('crypto');
const User = require('./models/User');

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

const admin = new User({
    firstName: 'Admin',
    lastName: 'Principal',
    email: 'admin@example.com',
    password: crypto.createHmac('sha256', process.env.HASH_SECRET).update('Admin123!').digest('hex'),
    role: 'admin'
});

admin.save().then(() => {
    console.log('Admin créé');
    mongoose.connection.close();
});
