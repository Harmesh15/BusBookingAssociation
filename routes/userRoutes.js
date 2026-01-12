const express = require("express");
const router = express.Router();
const userController = require("../controller/userController");

router.post("/add",userController.addUserEntries);
router.post("/booking",userController.makeBooking);
router.get("/:id/bookings",userController.getUserBookings);


module.exports = router;



