const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {dashboardStats} = require("../controllers/adminController");

router.get("/stats",auth,dashboardStats);

module.exports = router;