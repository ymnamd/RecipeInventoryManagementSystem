const User = require('../models/User');


const userController = {

    showHomePage: async (req, res) => {
        const user = await User.findOne({ isLoggedIn: true });
        if (!user) {
            return res.redirect('/api/users/login-33120374');
        }

        const UserModel = require('../models/User');
        const RecipeModel = require('../models/Recipe');
        const InventoryModel = require('../models/UserInventory');

        const [userCount, recipeCount, inventoryCount] = await Promise.all([
            UserModel.countDocuments(),
            RecipeModel.countDocuments(),
            InventoryModel.countDocuments()
        ]);

        res.render('index.ejs', {
            user,
            userCount,
            recipeCount,
            inventoryCount
        });
    },
    showRegistrationForm: (req, res) => {
        res.render('register.ejs', { error: null });
    },

    showLoginForm: (req, res) => {
        res.render('login.ejs', { error: null });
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

            res.redirect('/api/users/login-33120374');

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
,
    loginUser: async (req, res) => {
        try {
            const { email, password } = req.body;
            const user = await User.findOne({ email });
            if (!user) {
                return res.render('login.ejs', { error: 'Account not found' });
            }

            if (user.password !== password) {
                return res.render('login.ejs', { error: 'Invalid credentials' });
            }

            user.isLoggedIn = true;
            await user.save();
            return res.redirect('/');
        } catch (err) {
            return res.render('login.ejs', { error: 'Login failed' });
        }
    },

    logoutUser: async (req, res) => {
        try {
            const email = req.query.email || req.body.email;
            if (!email) {
                return res.redirect('/api/users/login-33120374');
            }
            const user = await User.findOne({ email });
            if (user) {
                user.isLoggedIn = false;
                await user.save();
            }
            return res.redirect('/api/users/login-33120374');
        } catch (err) {
            return res.redirect('/api/users/login-33120374');
        }
    }
};

module.exports = userController;
