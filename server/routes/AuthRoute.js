
const express = require('express');
const router = express.Router();
const { login } = require('../controllers/Auth.Controller');

router.post('/login', login);

module.exports = router;