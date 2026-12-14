const Product = require("../models/Product");
const Firm = require("../models/Firm");

exports.listProducts = async (req, res) => {
  const { search, category, foodType, sort } = req.query;
  const filter = { isAvailable: true, isHidden: false };
  if (category) filter.category = category;
  if (foodType) filter.foodType = foodType;
  if (search) filter.name = { $regex: search, $options: "i" };
  const sortOrder = sort === "za" ? -1 : 1;
  const approvedFirms = await Firm.find({ isApproved: true, isActive: true }).distinct("_id");
  filter.firm = { $in: approvedFirms };
  const products = await Product.find(filter).populate("firm", "name location").sort({ name: sortOrder });
  res.json({ products });
};

exports.getProduct = async (req, res) => {
  const product = await Product.findOne({ _id: req.params.id, isHidden: false })
    .populate("firm", "name location");
  if (!product) return res.status(404).json({ message: "Food item not found." });
  res.json({ product });
};

exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, category, foodType, firmId } = req.body;
    const firm = await Firm.findById(firmId);
    if (!firm) return res.status(404).json({ message: "Select a valid firm." });
    if (String(firm.vendor) !== String(req.user._id)) {
      return res.status(403).json({ message: "You can add products only to your own firm." });
    }
    if (req.user.vendorStatus !== "approved") {
      return res.status(403).json({ message: "Your vendor account is not approved yet." });
    }
    const product = await Product.create({
      name, description, price: Number(price), category, foodType, firm: firm._id,
      vendor: firm.vendor, image: req.file ? `/uploads/food/${req.file.filename}` : ""
    });
    res.status(201).json({ product });
  } catch (error) {
    res.status(400).json({ message: error.message || "Could not create product." });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found." });
    if (String(product.vendor) !== String(req.user._id)) {
      return res.status(403).json({ message: "You can update only your own products." });
    }
    ["name", "description", "price", "category", "foodType", "isAvailable"].forEach((field) => {
      if (req.body[field] !== undefined) product[field] = req.body[field];
    });
    if (req.file) product.image = `/uploads/food/${req.file.filename}`;
    await product.save();
    res.json({ product });
  } catch (error) {
    res.status(400).json({ message: "Could not update product." });
  }
};

exports.deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found." });
  if (String(product.vendor) !== String(req.user._id)) {
    return res.status(403).json({ message: "You can delete only your own products." });
  }
  await product.deleteOne();
  res.json({ message: "Product deleted." });
};
