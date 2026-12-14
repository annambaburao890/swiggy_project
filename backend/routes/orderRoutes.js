const router = require("express").Router();
const controller = require("../controllers/orderController");
const { protect, allowRoles } = require("../middleware/auth");
router.post("/", protect, allowRoles("customer"), controller.createOrder);
router.get("/mine", protect, allowRoles("customer"), controller.myOrders);
router.get("/vendor", protect, allowRoles("vendor"), controller.vendorOrders);
router.patch("/:id/status", protect, allowRoles("vendor"), controller.updateOrderStatus);
module.exports = router;
