const express = require("express");
const router = express.Router();

const {
    createApplication,
    getApplications,
    reviewApplication
  } = require("../controllers/applicationController");

router.post("/", createApplication);
router.get("/", getApplications);
router.patch("/:id/review", reviewApplication);

module.exports = router;

