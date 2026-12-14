require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");
const Firm = require("../models/Firm");
const Product = require("../models/Product");
const bcrypt = require("bcryptjs");

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  try {
    let vendor = await User.findOne({ email: "demo.vendor@example.com" });
    if (!vendor) {
      vendor = await User.create({
        name: "Demo Vendor", email: "demo.vendor@example.com",
        password: await bcrypt.hash("DemoVendor123!", 10),
        role: "vendor", vendorStatus: "approved"
      });
    }
    let firm = await Firm.findOne({ name: "Orange Plate Kitchen", vendor: vendor._id });
    if (!firm) firm = await Firm.create({
      name: "Orange Plate Kitchen", location: "Hyderabad",
      description: "Demo restaurant for local testing.", vendor: vendor._id,
      isApproved: true, isActive: true
    });
    const sample = [
      ["Chicken Biryani", 180, "Biryani", "non-veg"],
      ["Veg Biryani", 140, "Biryani", "veg"],
      ["Paneer Pizza", 220, "Pizza", "veg"],
      ["Classic Burger", 120, "Burger", "non-veg"],
      ["Masala Dosa", 80, "Dosa", "veg"]
    ];
    for (const [name, price, category, foodType] of sample) {
      await Product.updateOne(
        { name, firm: firm._id },
        { $setOnInsert: { name, price, category, foodType, firm: firm._id, vendor: vendor._id, description: "Demo menu item." } },
        { upsert: true }
      );
    }
    console.log("Demo vendor, firm and products are ready.");
  } finally { await mongoose.disconnect(); }
}
seed().catch((error) => { console.error(error); process.exit(1); });
