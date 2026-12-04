

const express = require("express");

const router = express.Router();

const {
    checkIn,
    checkOut,
    getMonthlyAttendance
} = require("../controllers/attendanceController");

// Employee Check-in
router.post("/check-in", checkIn);

// Employee Check-out
router.post("/check-out", checkOut);

// Get Monthly Attendance
router.get("/monthly/:userId", getMonthlyAttendance);

module.exports = router;
