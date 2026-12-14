const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

function makeToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "Name, email and password are required." });
    if (password.length < 6) return res.status(400).json({ message: "Password must contain at least 6 characters." });
    if (role && !["vendor", "customer"].includes(role)) return res.status(400).json({ message: "Invalid registration role." });

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(409).json({ message: "An account with this email already exists." });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name, email, password: hashedPassword,
      role: role === "vendor" ? "vendor" : "customer",
      vendorStatus: role === "vendor" ? "pending" : "approved"
    });
    res.status(201).json({
      token: makeToken(user),
      user: { id: user._id, name: user.name, email: user.email, role: user.role, vendorStatus: user.vendorStatus }
    });
  } catch (error) {
    res.status(500).json({ message: "Could not register account." });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || "").toLowerCase() });
    if (!user || !(await bcrypt.compare(password || "", user.password))) {
      return res.status(401).json({ message: "Email or password is incorrect." });
    }
    res.json({
      token: makeToken(user),
      user: { id: user._id, name: user.name, email: user.email, role: user.role, vendorStatus: user.vendorStatus }
    });
  } catch (error) {
    res.status(500).json({ message: "Could not log in." });
  }
};

exports.me = async (req, res) => {
  res.json({ user: req.user });
};
