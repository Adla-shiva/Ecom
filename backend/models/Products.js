const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  size: String,
  category: String,
  imageUrl: String,
  description: String
});

module.exports = mongoose.model("Product", productSchema);