const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipeController');



router.get('/api/recipes/add-33120374', recipeController.showNewRecipeForm);
router.post('/api/recipes/add-33120374', recipeController.createRecipe);
router.get('/api/recipes/list-33120374', recipeController.listRecipes);
router.get('/api/recipes/delete-recipe-form-33120374', recipeController.showDeleteRecipeForm);
router.post('/api/recipes/delete-33120374/:recipeId', recipeController.deleteRecipe);

module.exports = router;
