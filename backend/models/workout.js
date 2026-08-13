const mongoose = require("mongoose");

const exerciseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    sets: {
        type: Number,
        required: true
    },

    reps: {
        type: Number,
        required: true
    }
});

const workoutSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        goal: {
            type: String,
            required: true
        },

        fitnessLevel: {
            type: String,
            required: true
        },

        day: {
            type: String,
            required: true
        },

        exercises: {
            type: [exerciseSchema],
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Workout", workoutSchema);