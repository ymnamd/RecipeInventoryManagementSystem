const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const validateRegistration = require('../middleware/validateRegistration');


router.get('/', userController.showHomePage);
router.get('/register-33120374', userController.showRegistrationForm);
router.post('/register-33120374', validateRegistration, userController.registerUser);
router.get('/login-33120374', userController.showLoginForm);
router.post('/login-33120374', userController.loginUser);
router.get('/logout-33120374', userController.logoutUser);

module.exports = router;
