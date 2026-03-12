// routes/paymentRoutes.js

const express = require("express");
const router = express.Router();

const paymentController = require("../controllers/paymentcontroller");

router.post("/create",paymentController.createPayment);

router.post(
  "/webhook",
  express.raw({type:"application/json"}),
  paymentController.webhookHandler
);

module.exports = router;