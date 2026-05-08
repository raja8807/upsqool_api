// getActivities

const express = require("express");
const {
  getActivities,
  getActivitiesByChild,
} = require("../controllers/Activity/Query/Activity.query.controller");
const {
  addActivity,
  updateActivityScore,
} = require("../controllers/Activity/Command/Activity.command.controller");
const router = express.Router();

router.get("/all", getActivities);
router.get("/child/:childId", getActivitiesByChild);
router.post("/", addActivity);
router.put("/:id/score", updateActivityScore);

module.exports = router;
