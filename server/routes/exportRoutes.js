const express = require("express");
const { exportApplications } = require("../controllers/exportController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, exportApplications);

module.exports = router;