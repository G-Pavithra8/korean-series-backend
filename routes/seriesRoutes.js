const express = require("express");
const router = express.Router();
const {
  addSeries,
  getSeries,
  getOne,
  updateSeries,
  deleteSeries
} = require("../controllers/seriesController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.get("/", getSeries);
router.get("/:id", getOne);

router.post("/", auth, role("admin"), addSeries);
router.put("/:id", auth, role("admin"), updateSeries);
router.delete("/:id", auth, role("admin"), deleteSeries);

module.exports = router;