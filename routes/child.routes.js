// createChild

const express = require("express");
const {
  createChild,
  updateChild,
} = require("../controllers/Child/Command/Child.command.controller");
const {
  getChildren,
} = require("../controllers/Child/Query/Child.query.controller");
const router = express.Router();

router.get("/", getChildren);
router.post("/", createChild);
router.put("/:childId", updateChild);

module.exports = router;
