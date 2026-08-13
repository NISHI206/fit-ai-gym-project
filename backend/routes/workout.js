const express = require("express");

const router = express.Router();

const {
    getWorkoutPlan
} = require("../controllers/workoutController");


// GET personalized workout
router.get("/:userId", getWorkoutPlan);

module.exports = router;