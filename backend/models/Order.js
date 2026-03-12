// models/Order.js

const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: String,
  productId: String,
  amount: Number,
  currency: {
    type: String,
    default: "inr"
  },
  paymentIntentId: String,
  status: {
    type: String,
    enum: ["pending","paid","failed"],
    default: "pending"
  }
},{timestamps:true});

module.exports = mongoose.model("Order",orderSchema);