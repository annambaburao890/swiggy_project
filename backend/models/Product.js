const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true, trim: true },
  foodType: { type: String, enum: ["veg", "non-veg"], default: "veg" },
  image: { type: String, default: "" },
  firm: { type: mongoose.Schema.Types.ObjectId, ref: "Firm", required: true },
  vendor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  isAvailable: { type: Boolean, default: true },
  isHidden: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);
