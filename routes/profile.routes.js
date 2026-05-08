const express = require("express");
const router = express.Router();

const {
  createProfile,
} = require("../controllers/Profile/Command/Profile.command.controller");
const {
  getCurrentUserProfile,
} = require("../controllers/Profile/Query/Profile.Query.Controller");

router.post("/", createProfile);
router.get("/", getCurrentUserProfile);

module.exports = router;
