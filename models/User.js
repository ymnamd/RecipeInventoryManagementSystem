const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
  userId: {
    type: String,
    unique: true,
    match: /^U-\d{5}$/,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email address']
  },
  password: {
    type: String,
    required: true,
    minLength: 8,
    validate: {
      validator: function(v) {
        return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(v);
      },
      message: 'Password must be at least 8 characters and contain at least one uppercase letter, one lowercase letter, one number, and one special character'
    }
  },
  fullname: {
    type: String,
    required: true,
    trim: true,
    minLength: 2,
    maxLength: 100,
    match: [/^[a-zA-Z\s\-']+$/, 'Full name can only contain letters, spaces, hyphens, and apostrophes']
  },
  role: {
    type: String,
    required: true,
    enum: ['admin', 'chef', 'manager']
  },
  phone: {
    type: String,
    required: true,
    validate: {
      validator: function(v) {
        return /^\+?(?:[0-9] ?){6,14}[0-9]$/.test(v);
      },
      message: props => `${props.value} is not a valid phone number!`
    }
  }
  ,
  isLoggedIn: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true 
});

userSchema.pre('save', async function(next) {
  if (!this.userId) {
    const count = await this.constructor.countDocuments();
    this.userId = `U-${String(count + 1).padStart(5, '0')}`;
  }
  next();
});

const User = mongoose.model('User', userSchema);
module.exports = User;
