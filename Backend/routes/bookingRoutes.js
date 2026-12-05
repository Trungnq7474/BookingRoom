const express = require("express");
const router = express.Router();
const upload = require("multer")();

const { getBooking, addBooking, deleteBooking, approveBooking, rejectBooking, getBookingHistory } = require("../controllers/bookingController.js");

const checkLogin = require("../middlewares/authMiddleware.js");

router.get("/", getBooking);
router.post("/", upload.none(), addBooking);
router.delete("/:booking_id", deleteBooking);
router.put("/:booking_id", approveBooking);
router.put("/:booking_id/reject", rejectBooking);
router.get("/history", checkLogin, getBookingHistory);

module.exports = router;