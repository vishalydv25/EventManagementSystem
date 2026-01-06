const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String }, // Storing URL or path
  status: { type: String, default: 'Available' }
});

module.exports = mongoose.model('Item', ItemSchema);