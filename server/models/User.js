const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['admin', 'vendor', 'user'], 
    default: 'user' 
  },
  // Specific to Vendor
  category: { 
    type: String, 
    enum: ['Catering', 'Florist', 'Decoration', 'Lighting', ''] 
  }, 
  // Specific to Vendor Membership (Requirement #12, #13)
  membership: {
    active: { type: Boolean, default: false },
    type: { type: String, enum: ['6 months', '1 year', '2 years'] },
    expiryDate: { type: Date }
  }
});

module.exports = mongoose.model('User', UserSchema);