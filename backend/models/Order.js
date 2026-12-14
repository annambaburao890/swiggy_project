const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
    firm: { type: mongoose.Schema.Types.ObjectId, ref: "Firm", required: true },
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  }],
  totalAmount: { type: Number, required: true },
  customerName: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  paymentMethod: { type: String, enum: ["COD", "UPI"], required: true },
  status: {
    type: String,
    enum: ["Placed", "Accepted", "Preparing", "Ready", "Completed", "Cancelled"],
    default: "Placed"
  }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
