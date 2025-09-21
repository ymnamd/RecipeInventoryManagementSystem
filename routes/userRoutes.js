const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const validateRegistration = require('../middleware/validateRegistration');


router.get('/', userController.showHomePage);
router.get('/api/users/register-33120374', userController.showRegistrationForm);
router.post('/api/users/register-33120374', validateRegistration, userController.registerUser);
router.get('/api/users/login-33120374', userController.showLoginForm);
router.post('/api/users/login-33120374', userController.loginUser);
router.get('/api/users/logout-33120374', userController.logoutUser);

module.exports = router;
