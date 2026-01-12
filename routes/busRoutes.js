const express = require("express");
const router = express.Router();
const busController = require("../controller/busController");

router.post("/add",busController.addbusEntries);
router.get("/:id/bookings",busController.getBusBookings);


module.exports = router;