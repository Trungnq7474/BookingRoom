const express = require("express");
const router = express.Router();
const upload = require("multer")();

const { getBooking, addBooking, deleteBooking, approveBooking, rejectBooking } = require("../controllers/bookingController.js");

router.get("/", getBooking);
router.post("/", upload.none(), addBooking);
router.delete("/:booking_id", deleteBooking);
router.put("/:booking_id", approveBooking);
router.put("/:booking_id/reject", rejectBooking);

module.exports = router;