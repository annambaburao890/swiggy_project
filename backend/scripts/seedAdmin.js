require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const email = (process.env.ADMIN_EMAIL || "").toLowerCase();
    if (!email || !process.env.ADMIN_PASSWORD || !process.env.JWT_SECRET) {
      throw new Error("Set ADMIN_EMAIL, ADMIN_PASSWORD, MONGO_URI and JWT_SECRET in .env first.");
    }
    const existing = await User.findOne({ email });
    if (existing) {
      console.log("Admin account already exists.");
    } else {
      const password = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
      await User.create({ name: process.env.ADMIN_NAME || "Admin", email, password, role: "admin", vendorStatus: "approved" });
      console.log(`Admin created: ${email}`);
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
seed();
