const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/user');

dotenv.config();
connectDB();

const createUser = async () => {
    const hashedPassword = await bcrypt.hash('password123', 10);
    const user = new User({
        name: 'Admin',
        email: 'admin@test.com',
        password: hashedPassword,
        role: 'Super Admin'
    });
    await user.save();
    console.log('User created');
    process.exit();
};

createUser();