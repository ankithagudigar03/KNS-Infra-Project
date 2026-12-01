
const express = require("express");

const router = express.Router();

const {
  trackVisitor,
} = require("../controllers/visitorController");

// Track visitor activity
router.post("/track", trackVisitor);

module.exports = router;
