const express = require("express");
const router = express.Router();

const authenticate = require("../middleware/authMiddleware");
const {
  restrictToAdminOnly,
  isAdmin,
} = require("../middleware/roleMiddleware");

router.use("/auth", require("./authRoutes"));
router.use("/profile", authenticate, require("./profile.routes"));
router.use("/child", authenticate, require("./child.routes"));
router.use("/activities", authenticate, require("./activity.routes"));

module.exports = router;
