const express = require("express");

const router = express.Router();

const {
    saveWorkoutLog,
    getTodayWorkout
} = require("../controllers/workoutLogController");


// Save workout
router.post(
    "/",
    saveWorkoutLog
);


// Get today's workout
router.get(
    "/:userId",
    getTodayWorkout
);


module.exports = router;