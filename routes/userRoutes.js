const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const validateRegistration = require('../middleware/validateRegistration');


router.get('/register-33120374', userController.showRegistrationForm);
router.post('/register-33120374', validateRegistration, userController.registerUser);

module.exports = router;
