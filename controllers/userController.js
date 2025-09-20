const User = require('../models/User');

const userController = {
    showRegistrationForm: (req, res) => {
        res.render('register.ejs', { error: null });
    },

    registerUser: async (req, res) => {
        try {
            const { fullname, email, phone, password, role } = req.body;

            const existingUser = await User.findOne({ email });
            if (existingUser) {
                return res.render('register.ejs', { 
                    error: 'Email already registered',
                    formData: { fullname, phone, role } 
                });
            }

            const user = new User({
                fullname,
                email,
                phone,
                password, 
                role
            });

            await user.save();

            res.redirect('/login-33120374');

        } catch (error) {
            let errorMessage = 'Registration failed';
            
            if (error.name === 'ValidationError') {
                errorMessage = Object.values(error.errors)
                    .map(err => err.message)
                    .join(', ');
            }

            res.render('register.ejs', { 
                error: errorMessage,
                formData: req.body 
            });
        }
    }
};

module.exports = userController;
