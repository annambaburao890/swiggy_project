const User = require("../models/User");
const Firm = require("../models/Firm");
const Product = require("../models/Product");
const Order = require("../models/Order");

exports.dashboard = async (req, res) => {
  const [vendors, customers, firms, products, orders] = await Promise.all([
    User.countDocuments({ role: "vendor" }),
    User.countDocuments({ role: "customer" }),
    Firm.countDocuments(),
    Product.countDocuments(),
    Order.countDocuments()
  ]);
  res.json({ counts: { vendors, customers, firms, products, orders } });
};

exports.vendors = async (req, res) => {
  const vendors = await User.find({ role: "vendor" }).select("-password").sort({ createdAt: -1 });
  res.json({ vendors });
};

exports.updateVendorStatus = async (req, res) => {
  const { status } = req.body;
  if (!["pending", "approved", "rejected"].includes(status)) return res.status(400).json({ message: "Invalid vendor status." });
  const vendor = await User.findOneAndUpdate(
    { _id: req.params.id, role: "vendor" }, { vendorStatus: status }, { new: true }
  ).select("-password");
  if (!vendor) return res.status(404).json({ message: "Vendor not found." });
  res.json({ vendor });
};

exports.firms = async (req, res) => {
  const firms = await Firm.find().populate("vendor", "name email").sort({ createdAt: -1 });
  res.json({ firms });
};

exports.updateFirmStatus = async (req, res) => {
  const firm = await Firm.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!firm) return res.status(404).json({ message: "Firm not found." });
  res.json({ firm });
};

exports.moderateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, { isHidden: Boolean(req.body.isHidden) }, { new: true });
  if (!product) return res.status(404).json({ message: "Product not found." });
  res.json({ product });
};

exports.orders = async (req, res) => {
  const orders = await Order.find().populate("customer", "name email").sort({ createdAt: -1 });
  res.json({ orders });
};
