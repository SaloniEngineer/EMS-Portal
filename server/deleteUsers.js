const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/user');

dotenv.config();
connectDB();

const deleteUsers = async () => {
    await User.deleteMany({});
    console.log('All users deleted');
    process.exit();
};

setTimeout(deleteUsers, 1000);