const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");
console.log("Order Controller:", orderController);
router.get("/", orderController.getOrders);
router.post("/", orderController.createOrder);

module.exports = router;