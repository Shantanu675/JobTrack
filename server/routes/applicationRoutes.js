const express = require("express");

const {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
} = require("../controllers/applicationController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// All application routes require authentication
router.use(protect);

router.route("/")
  .get(getApplications)
  .post(createApplication);

router.route("/:id")
  .put(updateApplication)
  .delete(deleteApplication);

module.exports = router;