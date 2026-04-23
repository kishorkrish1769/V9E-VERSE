const express = require('express');
const router = express.Router();
const { signup, login, adminLogin, managerLogin } = require('../controllers/authController');

router.post('/signup', signup);
router.post('/login', login);
router.post('/admin-login', adminLogin);
router.post('/manager-login', managerLogin);

module.exports = router;
