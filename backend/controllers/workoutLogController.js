const WorkoutLog = require("../models/workoutLog");


// ==================== SAVE WORKOUT ====================

const saveWorkoutLog = async (req, res) => {
    try {

        const {
            userId,
            exercises
        } = req.body;

        if (!userId || !exercises) {
            return res.status(400).json({
                success: false,
                message: "User ID and exercises are required"
            });
        }

        const today =
            new Date().toISOString().split("T")[0];


        // Check if today's workout already exists
        let workoutLog =
            await WorkoutLog.findOne({
                userId: userId,
                workoutDate: today
            });


        if (workoutLog) {

            workoutLog.exercises =
                exercises;

            workoutLog.completed =
                exercises.length > 0 &&
                exercises.every(
                    exercise => exercise.completed
                );

            await workoutLog.save();

        } else {

            workoutLog =
                await WorkoutLog.create({

                    userId: userId,

                    workoutDate: today,

                    exercises: exercises,

                    completed:
                        exercises.length > 0 &&
                        exercises.every(
                            exercise =>
                                exercise.completed
                        )
                });
        }


        res.json({

            success: true,

            message: "Workout saved successfully",

            workout: workoutLog

        });

    } catch (error) {

        console.error(
            "Save workout error:",
            error
        );

        res.status(500).json({

            success: false,

            message: "Unable to save workout"

        });
    }
};


// ==================== GET TODAY'S WORKOUT ====================

const getTodayWorkout = async (req, res) => {

    try {

        const userId =
            req.params.userId;

        const today =
            new Date()
                .toISOString()
                .split("T")[0];


        const workout =
            await WorkoutLog.findOne({

                userId: userId,

                workoutDate: today

            });


        if (!workout) {

            return res.json({

                success: true,

                workout: null

            });
        }


        res.json({

            success: true,

            workout: workout

        });


    } catch (error) {

        console.error(
            "Get workout error:",
            error
        );

        res.status(500).json({

            success: false,

            message: "Unable to get workout"

        });
    }
};


module.exports = {

    saveWorkoutLog,

    getTodayWorkout

};