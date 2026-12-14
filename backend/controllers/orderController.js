const Order = require("../models/Order");
const Product = require("../models/Product");

exports.createOrder = async (req, res) => {
  try {
    const { items, customerName, phone, address, paymentMethod } = req.body;
    if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ message: "Your cart is empty." });
    if (!customerName || !phone || !address) return res.status(400).json({ message: "Please complete your delivery details." });
    if (!["COD", "UPI"].includes(paymentMethod)) return res.status(400).json({ message: "Choose COD or UPI." });

    const orderItems = [];
    let totalAmount = 0;
    for (const cartItem of items) {
      const product = await Product.findOne({ _id: cartItem.productId, isAvailable: true, isHidden: false });
      const quantity = Number(cartItem.quantity);
      if (!product || !Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({ message: "One of the cart items is unavailable." });
      }
      orderItems.push({
        product: product._id, name: product.name, price: product.price, quantity,
        firm: product.firm, vendor: product.vendor
      });
      totalAmount += product.price * quantity;
    }

    const order = await Order.create({
      customer: req.user._id, items: orderItems, totalAmount,
      customerName, phone, address, paymentMethod
    });
    res.status(201).json({ order });
  } catch (error) {
    res.status(500).json({ message: "Could not place your order." });
  }
};

exports.myOrders = async (req, res) => {
  const orders = await Order.find({ customer: req.user._id }).sort({ createdAt: -1 });
  res.json({ orders });
};

exports.vendorOrders = async (req, res) => {
  const orders = await Order.find({ "items.vendor": req.user._id }).sort({ createdAt: -1 });
  res.json({ orders });
};

exports.updateOrderStatus = async (req, res) => {
  const allowed = ["Accepted", "Preparing", "Ready", "Completed", "Cancelled"];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ message: "Invalid order status." });
  const order = await Order.findOne({ _id: req.params.id, "items.vendor": req.user._id });
  if (!order) return res.status(404).json({ message: "Order not found for your restaurant." });
  order.status = req.body.status;
  await order.save();
  res.json({ order });
};
