const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const recipeSchema = new Schema({
  recipeId: {
    type: String,
    required: true,
    unique: true,
    match: /^R-\d{5}$/ 
  },
  userId: {
    type: String,
    required: true,
    match: /^U-\d{5}$/, 
    ref: 'User' 
  },
  title: {
    type: String,
    required: true,
    minLength: 3,
    maxLength: 100,
    trim: true
  },
  chef: {
    type: String,
    required: true,
    minLength: 2,
    maxLength: 50,
    match: [/^[a-zA-Z\s\-']+$/, 'Chef name can only contain letters, spaces, hyphens, and apostrophes']
  },
  ingredients: {
    type: [String],
    required: true,
    validate: {
      validator: function(v) {
        return v.length >= 1 && v.length <= 20 && v.every(ingredient => ingredient.length >= 3);
      },
      message: 'Must have 1-20 ingredients, each at least 3 characters long'
    }
  },
  instructions: {
    type: [String],
    required: true,
    validate: {
      validator: function(v) {
        return v.length >= 1 && v.length <= 15 && v.every(step => step.length >= 10);
      },
      message: 'Must have 1-15 steps, each at least 10 characters long'
    }
  },
  mealType: {
    type: String,
    required: true,
    enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack']
  },
  cuisineType: {
    type: String,
    required: true,
    enum: ['Italian', 'Asian', 'Mexican', 'American', 'French', 'Indian', 'Mediterranean', 'Other']
  },
  prepTime: {
    type: Number,
    required: true,
    min: 1,
    max: 480  
  },
  difficulty: {
    type: String,
    required: true,
    enum: ['Easy', 'Medium', 'Hard']
  },
  servings: {
    type: Number,
    required: true,
    min: 1,
    max: 20
  },
  createdDate: {
    type: Date,
    required: true,
    validate: {
      validator: function(v) {
        return v <= new Date();
      },
      message: 'Created date cannot be in the future'
    }
  }
});

recipeSchema.pre('save', async function(next) {
  if (!this.recipeId) {
    const count = await this.constructor.countDocuments();
    this.recipeId = `R-${String(count + 1).padStart(5, '0')}`;
  }
  next();
});

recipeSchema.index({ userId: 1, title: 1 }, { unique: true });

const Recipe = mongoose.model('Recipe', recipeSchema);
module.exports = Recipe;
