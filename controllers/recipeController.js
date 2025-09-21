const User = require('../models/User');
const Recipe = require('../models/Recipe');

const recipeController = {
    showNewRecipeForm: async (req, res) => {
        const user = await User.findOne({ isLoggedIn: true });
        if (!user) {
            return res.redirect('/api/users/login-33120374');
        }
        res.render('new-recipe-form.ejs', { user, error: null });
    },

    createRecipe: async (req, res) => {
        const user = await User.findOne({ isLoggedIn: true });
        if (!user) {
            return res.redirect('/api/users/login-33120374');
        }
        try {
            const ingredients = req.body.ingredients.split(',').map(i => i.trim()).filter(i => i.length > 0);
            const instructions = req.body.instructions.split(/\r?\n/).map(i => i.trim()).filter(i => i.length > 0);

            const existing = await Recipe.findOne({ userId: user.userId, title: req.body.title });
            if (existing) {
                return res.render('new-recipe-form.ejs', { user, error: 'You already have a recipe with this title.' });
            }

            const recipe = new Recipe({
                userId: user.userId,
                title: req.body.title,
                chef: req.body.chef,
                ingredients,
                instructions,
                mealType: req.body.mealType,
                cuisineType: req.body.cuisineType,
                prepTime: req.body.prepTime,
                difficulty: req.body.difficulty,
                servings: req.body.servings,
                createdDate: new Date()
            });

            await recipe.save();
            res.redirect('/');
        } catch (error) {
            console.log('Recipe creation error:', error); 
            let errorMessage = 'Recipe creation failed.';
            if (error.name === 'ValidationError') {
                errorMessage = Object.values(error.errors).map(e => e.message).join(', ');
            }
            res.render('new-recipe-form.ejs', { user, error: errorMessage });
        }
    },

    listRecipes: async (req, res) => {
        try {
            const recipes = await Recipe.find({});
            res.render('list-recipes.ejs', { recipes });
        } catch (error) {
            res.render('list-recipes.ejs', { recipes: [], error: 'Failed to load recipes.' });
        }
    },

    deleteRecipe: async (req, res) => {
        try {
            const recipe = await Recipe.findOne({ recipeId: req.params.recipeId });
            if (!recipe) {
                return res.render('delete-recipe-form.ejs', { notFound: true, error: null, success: null });
            }
            const result = await Recipe.deleteOne({ recipeId: req.params.recipeId });
            if (result.deletedCount === 1) {
                return res.render('delete-recipe-form.ejs', { notFound: null, error: null, success: 'Recipe deleted successfully.' });
            } else {
                return res.render('delete-recipe-form.ejs', { notFound: null, error: 'Recipe could not be deleted.', success: null });
            }
        } catch (error) {
            return res.render('delete-recipe-form.ejs', { notFound: null, error: 'Failed to delete recipe.', success: null });
        }
    },

    showDeleteRecipeForm: async function(req, res) {
        const user = await User.findOne({ isLoggedIn: true });
        if (!user) {
            return res.redirect('/api/users/login-33120374');
        }
        res.render('delete-recipe-form.ejs', { error: null, success: null, notFound: null });
    },

    showUpdateRecipeForm: async (req, res) => {
        const user = await User.findOne({ isLoggedIn: true });
        if (!user) {
            return res.redirect('/api/users/login-33120374');
        }
        try {
            const recipe = await Recipe.findOne({ recipeId: req.params.recipeId, userId: user.userId });
            if (!recipe) {
                return res.render('update-recipe-form.ejs', { recipe: null, error: 'Recipe not found.', success: null });
            }
            res.render('update-recipe-form.ejs', { recipe, error: null, success: null });
        } catch (error) {
            res.render('update-recipe-form.ejs', { recipe: null, error: 'Failed to load recipe.', success: null });
        }
    },
    updateRecipe: async (req, res) => {
        const user = await User.findOne({ isLoggedIn: true });
        if (!user) {
            return res.redirect('/api/users/login-33120374');
        }
        try {
            const recipe = await Recipe.findOne({ recipeId: req.params.recipeId, userId: user.userId });
            if (!recipe) {
                return res.render('update-recipe-form.ejs', { recipe: null, error: 'Recipe not found.', success: null });
            }
            recipe.title = req.body.title;
            recipe.chef = req.body.chef;
            recipe.ingredients = req.body.ingredients.split(',').map(i => i.trim()).filter(i => i.length > 0);
            recipe.instructions = req.body.instructions.split(/\r?\n/).map(i => i.trim()).filter(i => i.length > 0);
            recipe.mealType = req.body.mealType;
            recipe.cuisineType = req.body.cuisineType;
            recipe.prepTime = req.body.prepTime;
            recipe.difficulty = req.body.difficulty;
            recipe.servings = req.body.servings;
            await recipe.save();
            res.render('update-recipe-form.ejs', { recipe, error: null, success: 'Recipe updated successfully.' });
        } catch (error) {
            let errorMessage = 'Failed to update recipe.';
            if (error.name === 'ValidationError') {
                errorMessage = Object.values(error.errors).map(e => e.message).join(', ');
            }
            const recipe = await Recipe.findOne({ recipeId: req.params.recipeId, userId: user.userId });
            res.render('update-recipe-form.ejs', { recipe, error: errorMessage, success: null });
        }
    },
};

module.exports = recipeController;
