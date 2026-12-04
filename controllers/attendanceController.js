
const Attendance = require("../models/Attendance");
const User = require("../models/User");
const mongoose = require("mongoose");

// Employee Check-in
const checkIn = async (req, res) => {
    try {
        const { userId } = req.body;

        if (!userId) {
            return res.status(400).json({
                message: "User ID is required"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                message: "Invalid User ID"
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const today = new Date().toLocaleDateString("en-CA");

        const existingAttendance = await Attendance.findOne({
            user: userId,
            date: today
        });

        if (existingAttendance) {
            return res.status(409).json({
                message: "Employee has already checked in today"
            });
        }

        const attendance = await Attendance.create({
            user: userId,
            date: today,
            checkIn: new Date(),
            status: "Present"
        });

        return res.status(201).json({
            message: "Check-in successful",
            attendance
        });

    } catch (error) {
        console.error("Check-in Error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Employee has already checked in today"
            });
        }

        return res.status(500).json({
            message: "Server error during check-in"
        });
    }
};


// Employee Check-out
const checkOut = async (req, res) => {
    try {
        const { userId } = req.body;

        if (!userId) {
            return res.status(400).json({
                message: "User ID is required"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                message: "Invalid User ID"
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const today = new Date().toLocaleDateString("en-CA");

        const attendance = await Attendance.findOne({
            user: userId,
            date: today
        });

        if (!attendance) {
            return res.status(404).json({
                message: "Please check in before checking out"
            });
        }

        if (attendance.checkOut) {
            return res.status(409).json({
                message: "Employee has already checked out today"
            });
        }

        attendance.checkOut = new Date();
        await attendance.save();

        return res.status(200).json({
            message: "Check-out successful",
            attendance
        });

    } catch (error) {
        console.error("Check-out Error:", error);

        return res.status(500).json({
            message: "Server error during check-out"
        });
    }
};


// Get Monthly Attendance
const getMonthlyAttendance = async (req, res) => {
    try {
        const { userId } = req.params;
        const { month, year } = req.query;

        // Validate User ID
        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                message: "Invalid User ID"
            });
        }

        // Validate month and year
        if (!month || !year) {
            return res.status(400).json({
                message: "Please provide month and year"
            });
        }

        const monthNumber = Number(month);
        const yearNumber = Number(year);

        if (
            !Number.isInteger(monthNumber) ||
            monthNumber < 1 ||
            monthNumber > 12 ||
            !Number.isInteger(yearNumber) ||
            yearNumber < 2000 ||
            yearNumber > 2100
        ) {
            return res.status(400).json({
                message: "Invalid month or year"
            });
        }

        // Check if employee exists
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Create monthly date range
        const startDate =
            `${yearNumber}-${String(monthNumber).padStart(2, "0")}-01`;

        const nextMonth = new Date(yearNumber, monthNumber, 1);

        const endDate =
            `${nextMonth.getFullYear()}-${String(nextMonth.getMonth() + 1).padStart(2, "0")}-01`;

        // Fetch attendance records
        const attendanceRecords = await Attendance.find({
            user: userId,
            date: {
                $gte: startDate,
                $lt: endDate
            }
        }).sort({ date: 1 });

        return res.status(200).json({
            message: "Monthly attendance fetched successfully",
            totalRecords: attendanceRecords.length,
            attendance: attendanceRecords
        });

    } catch (error) {
        console.error("Monthly Attendance Error:", error);

        return res.status(500).json({
            message: "Server error while fetching monthly attendance"
        });
    }
};


module.exports = {
    checkIn,
    checkOut,
    getMonthlyAttendance
};
