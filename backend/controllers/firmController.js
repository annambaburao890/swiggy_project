const Firm = require("../models/Firm");

exports.createFirm = async (req, res) => {
  try {
    if (req.user.role !== "vendor") return res.status(403).json({ message: "Only vendors create their restaurant firms." });
    if (req.user.vendorStatus !== "approved") return res.status(403).json({ message: "Your vendor account is waiting for admin approval." });
    const firm = await Firm.create({
      name: req.body.name,
      description: req.body.description,
      location: req.body.location,
      image: req.file ? `/uploads/firms/${req.file.filename}` : "",
      vendor: req.user._id
    });
    res.status(201).json({ firm });
  } catch (error) {
    res.status(400).json({ message: error.message || "Could not create firm." });
  }
};

exports.myFirms = async (req, res) => {
  const firms = await Firm.find({ vendor: req.user._id }).sort({ createdAt: -1 });
  res.json({ firms });
};

exports.publicFirms = async (req, res) => {
  const firms = await Firm.find({ isApproved: true, isActive: true }).populate("vendor", "name");
  res.json({ firms });
};

exports.updateFirm = async (req, res) => {
  try {
    const firm = await Firm.findOne({ _id: req.params.id, vendor: req.user._id });
    if (!firm) return res.status(404).json({ message: "Firm not found." });
    ["name", "description", "location"].forEach((field) => {
      if (req.body[field] !== undefined) firm[field] = req.body[field];
    });
    if (req.file) firm.image = `/uploads/firms/${req.file.filename}`;
    await firm.save();
    res.json({ firm });
  } catch (error) {
    res.status(400).json({ message: "Could not update firm." });
  }
};
