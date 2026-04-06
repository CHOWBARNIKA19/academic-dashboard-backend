const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { getStudentById } = require("../controllers/studentController");

router.get("/:id", auth, getStudentById);

module.exports = router;