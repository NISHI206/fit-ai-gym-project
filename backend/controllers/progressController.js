const WorkoutLog = require("../models/workoutLog");

const getProgress = async (req, res) => {
    try {
        const userId = req.params.userId;

        const workouts = await WorkoutLog.find({
            userId: userId
        }).sort({ createdAt: -1 });

        const completedWorkouts = workouts.filter(
            workout => workout.completed === true
        );

        let exercisesCompleted = 0;

        workouts.forEach(workout => {
            workout.exercises.forEach(exercise => {
                if (exercise.completed) {
                    exercisesCompleted++;
                }
            });
        });

        // Last 7 days
        const today = new Date();
        const sevenDaysAgo = new Date();

        sevenDaysAgo.setDate(
            today.getDate() - 6
        );

        const weeklyWorkouts = workouts.filter(workout => {
            const workoutDate = new Date(
                workout.workoutDate
            );

            return workoutDate >= sevenDaysAgo;
        });

        const weeklyCompleted =
            weeklyWorkouts.filter(
                workout => workout.completed
            ).length;

        const weeklyProgress = Math.min(
            Math.round(
                (weeklyCompleted / 7) * 100
            ),
            100
        );

        // Simple streak calculation
        let streak = 0;

        const completedDates =
            completedWorkouts.map(
                workout => workout.workoutDate
            );

        let checkDate = new Date();

        while (true) {

            const dateString =
                checkDate
                    .toISOString()
                    .split("T")[0];

            if (completedDates.includes(dateString)) {
                streak++;
            } else {
                break;
            }

            checkDate.setDate(
                checkDate.getDate() - 1
            );
        }

        res.json({
            success: true,

            progress: {
                totalWorkouts:
                    completedWorkouts.length,

                exercisesCompleted:
                    exercisesCompleted,

                weeklyProgress:
                    weeklyProgress,

                currentStreak:
                    streak
            }
        });

    } catch (error) {

        console.error(
            "Progress error:",
            error
        );

        res.status(500).json({
            success: false,
            message: "Unable to load progress"
        });
    }
};

module.exports = {
    getProgress
};