const router = require("express").Router();
const controller = require("../controllers/firmController");
const { protect, allowRoles } = require("../middleware/auth");
const { firmUpload } = require("../middleware/upload");
router.get("/public", controller.publicFirms);
router.get("/mine", protect, allowRoles("vendor"), controller.myFirms);
router.post("/", protect, allowRoles("vendor"), firmUpload.single("image"), controller.createFirm);
router.put("/:id", protect, allowRoles("vendor"), firmUpload.single("image"), controller.updateFirm);
module.exports = router;
