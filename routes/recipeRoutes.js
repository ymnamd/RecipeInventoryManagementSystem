const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipeController');


router.get('/api/recipes/add-33120374', recipeController.showNewRecipeForm);
router.post('/api/recipes/add-33120374', recipeController.createRecipe);

module.exports = router;
