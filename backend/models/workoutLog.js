const mongoose = require("mongoose");

const workoutLogSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        workoutDate: {
            type: String,
            required: true
        },

        exercises: [
            {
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
                },

                completed: {
                    type: Boolean,
                    default: false
                }
            }
        ],

        completed: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "WorkoutLog",
    workoutLogSchema
);