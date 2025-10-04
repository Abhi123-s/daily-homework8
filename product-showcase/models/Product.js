// Mongoose model for Product
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: String
});

module.exports = mongoose.model('Product', productSchema);
