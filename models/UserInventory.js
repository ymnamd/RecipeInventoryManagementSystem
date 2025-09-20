const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userInventorySchema = new Schema({
  inventoryId: {
    type: String,
    required: true,
    unique: true,
    match: /^I-\d{5}$/ 
  },
  userId: {
    type: String,
    required: true,
    match: /^U-\d{5}$/, 
    ref: 'User' 
  },
  ingredientName: {
    type: String,
    required: true,
    trim: true,
    minLength: 2,
    maxLength: 50,
    match: [/^[a-zA-Z\s\-]+$/, 'Ingredient name can only contain letters, spaces, and hyphens']
  },
  quantity: {
    type: Number,
    required: true,
    min: 0.01,
    max: 9999,
    validate: {
      validator: function(v) {
        return v > 0;
      },
      message: 'Quantity must be greater than 0'
    }
  },
  unit: {
    type: String,
    required: true,
    enum: ['pieces', 'kg', 'g', 'liters', 'ml', 'cups', 'tbsp', 'tsp', 'dozen']
  },
  category: {
    type: String,
    required: true,
    enum: ['Vegetables', 'Fruits', 'Meat', 'Dairy', 'Grains', 'Spices', 'Beverages', 'Frozen', 'Canned', 'Other']
  },
  purchaseDate: {
    type: Date,
    required: true,
    validate: {
      validator: function(v) {
        return v <= new Date();
      },
      message: 'Purchase date cannot be in the future'
    }
  },
  expirationDate: {
    type: Date,
    required: true,
    validate: {
      validator: function(v) {
        return v > this.purchaseDate;
      },
      message: 'Expiration date must be after purchase date'
    }
  },
  location: {
    type: String,
    required: true,
    enum: ['Fridge', 'Freezer', 'Pantry', 'Counter', 'Cupboard']
  },
  cost: {
    type: Number,
    required: true,
    min: 0.01,
    max: 999.99,
    validate: {
      validator: function(v) {
        return /^\d+(\.\d{1,2})?$/.test(v.toString());
      },
      message: 'Cost must have at most 2 decimal places and be between $0.01 and $999.99'
    }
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

userInventorySchema.pre('save', async function(next) {
  if (!this.inventoryId) {
    const count = await this.constructor.countDocuments();
    this.inventoryId = `I-${String(count + 1).padStart(5, '0')}`;
  }
  next();
});

const UserInventory = mongoose.model('UserInventory', userInventorySchema);
module.exports = UserInventory;
