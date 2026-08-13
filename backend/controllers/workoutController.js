const User = require("../models/user");

// ==================== GET WORKOUT PLAN ====================

const getWorkoutPlan = async (req, res) => {
    try {
        const userId = req.params.userId;

        // Find user
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const goal = user.goal;
        const fitnessLevel = user.fitnessLevel;
        const workoutDays = Number(user.workoutDays) || 5;

        let workoutPlan = [];

        // ==================== MUSCLE GAIN ====================

        if (goal === "muscle_gain") {
            workoutPlan = [
                {
                    day: "Monday",
                    exercises: [
                        {
                            name: "Push Ups",
                            sets: 3,
                            reps: 10
                        },
                        {
                            name: "Chest Press",
                            sets: 3,
                            reps: 12
                        },
                        {
                            name: "Tricep Extension",
                            sets: 3,
                            reps: 12
                        }
                    ]
                },

                {
                    day: "Tuesday",
                    exercises: [
                        {
                            name: "Squats",
                            sets: 3,
                            reps: 12
                        },
                        {
                            name: "Lunges",
                            sets: 3,
                            reps: 10
                        },
                        {
                            name: "Leg Press",
                            sets: 3,
                            reps: 12
                        }
                    ]
                },

                {
                    day: "Wednesday",
                    exercises: [
                        {
                            name: "Lat Pulldown",
                            sets: 3,
                            reps: 12
                        },
                        {
                            name: "Seated Row",
                            sets: 3,
                            reps: 12
                        },
                        {
                            name: "Bicep Curl",
                            sets: 3,
                            reps: 12
                        }
                    ]
                },

                {
                    day: "Thursday",
                    exercises: [
                        {
                            name: "Shoulder Press",
                            sets: 3,
                            reps: 10
                        },
                        {
                            name: "Lateral Raise",
                            sets: 3,
                            reps: 12
                        },
                        {
                            name: "Plank",
                            sets: 3,
                            reps: 30
                        }
                    ]
                },

                {
                    day: "Friday",
                    exercises: [
                        {
                            name: "Glute Bridge",
                            sets: 3,
                            reps: 12
                        },
                        {
                            name: "Bodyweight Squat",
                            sets: 3,
                            reps: 12
                        },
                        {
                            name: "Bird Dog",
                            sets: 3,
                            reps: 10
                        }
                    ]
                }
            ];
        }

        // ==================== WEIGHT LOSS ====================

        else if (goal === "weight_loss") {
            workoutPlan = [
                {
                    day: "Monday",
                    exercises: [
                        {
                            name: "Brisk Walk",
                            sets: 1,
                            reps: 20
                        },
                        {
                            name: "Bodyweight Squats",
                            sets: 3,
                            reps: 12
                        },
                        {
                            name: "Step Ups",
                            sets: 3,
                            reps: 10
                        }
                    ]
                },

                {
                    day: "Tuesday",
                    exercises: [
                        {
                            name: "Jumping Jacks",
                            sets: 3,
                            reps: 20
                        },
                        {
                            name: "Lunges",
                            sets: 3,
                            reps: 10
                        },
                        {
                            name: "Mountain Climbers",
                            sets: 3,
                            reps: 15
                        }
                    ]
                },

                {
                    day: "Wednesday",
                    exercises: [
                        {
                            name: "Brisk Walk",
                            sets: 1,
                            reps: 25
                        },
                        {
                            name: "Glute Bridge",
                            sets: 3,
                            reps: 12
                        },
                        {
                            name: "Plank",
                            sets: 3,
                            reps: 20
                        }
                    ]
                },

                {
                    day: "Thursday",
                    exercises: [
                        {
                            name: "Bodyweight Squats",
                            sets: 3,
                            reps: 15
                        },
                        {
                            name: "Step Ups",
                            sets: 3,
                            reps: 12
                        },
                        {
                            name: "Jumping Jacks",
                            sets: 3,
                            reps: 20
                        }
                    ]
                },

                {
                    day: "Friday",
                    exercises: [
                        {
                            name: "Brisk Walk",
                            sets: 1,
                            reps: 30
                        },
                        {
                            name: "Lunges",
                            sets: 3,
                            reps: 12
                        },
                        {
                            name: "Plank",
                            sets: 3,
                            reps: 25
                        }
                    ]
                }
            ];
        }

        // ==================== STRENGTH ====================

        else if (goal === "strength") {
            workoutPlan = [
                {
                    day: "Monday",
                    exercises: [
                        {
                            name: "Squats",
                            sets: 3,
                            reps: 8
                        },
                        {
                            name: "Push Ups",
                            sets: 3,
                            reps: 8
                        },
                        {
                            name: "Plank",
                            sets: 3,
                            reps: 20
                        }
                    ]
                },

                {
                    day: "Tuesday",
                    exercises: [
                        {
                            name: "Lunges",
                            sets: 3,
                            reps: 8
                        },
                        {
                            name: "Glute Bridge",
                            sets: 3,
                            reps: 10
                        },
                        {
                            name: "Bird Dog",
                            sets: 3,
                            reps: 10
                        }
                    ]
                },

                {
                    day: "Wednesday",
                    exercises: [
                        {
                            name: "Chest Press",
                            sets: 3,
                            reps: 8
                        },
                        {
                            name: "Shoulder Press",
                            sets: 3,
                            reps: 8
                        },
                        {
                            name: "Tricep Extension",
                            sets: 3,
                            reps: 10
                        }
                    ]
                },

                {
                    day: "Thursday",
                    exercises: [
                        {
                            name: "Squats",
                            sets: 3,
                            reps: 8
                        },
                        {
                            name: "Leg Press",
                            sets: 3,
                            reps: 10
                        },
                        {
                            name: "Lunges",
                            sets: 3,
                            reps: 8
                        }
                    ]
                },

                {
                    day: "Friday",
                    exercises: [
                        {
                            name: "Lat Pulldown",
                            sets: 3,
                            reps: 8
                        },
                        {
                            name: "Seated Row",
                            sets: 3,
                            reps: 10
                        },
                        {
                            name: "Bicep Curl",
                            sets: 3,
                            reps: 10
                        }
                    ]
                }
            ];
        }

        // ==================== GENERAL FITNESS ====================

        else {
            workoutPlan = [
                {
                    day: "Monday",
                    exercises: [
                        {
                            name: "Bodyweight Squats",
                            sets: 3,
                            reps: 12
                        },
                        {
                            name: "Push Ups",
                            sets: 3,
                            reps: 10
                        },
                        {
                            name: "Plank",
                            sets: 3,
                            reps: 20
                        }
                    ]
                },

                {
                    day: "Tuesday",
                    exercises: [
                        {
                            name: "Lunges",
                            sets: 3,
                            reps: 10
                        },
                        {
                            name: "Glute Bridge",
                            sets: 3,
                            reps: 12
                        },
                        {
                            name: "Bird Dog",
                            sets: 3,
                            reps: 10
                        }
                    ]
                },

                {
                    day: "Wednesday",
                    exercises: [
                        {
                            name: "Brisk Walk",
                            sets: 1,
                            reps: 20
                        },
                        {
                            name: "Stretching",
                            sets: 2,
                            reps: 10
                        }
                    ]
                },

                {
                    day: "Thursday",
                    exercises: [
                        {
                            name: "Push Ups",
                            sets: 3,
                            reps: 10
                        },
                        {
                            name: "Squats",
                            sets: 3,
                            reps: 12
                        },
                        {
                            name: "Plank",
                            sets: 3,
                            reps: 20
                        }
                    ]
                },

                {
                    day: "Friday",
                    exercises: [
                        {
                            name: "Lunges",
                            sets: 3,
                            reps: 10
                        },
                        {
                            name: "Glute Bridge",
                            sets: 3,
                            reps: 12
                        },
                        {
                            name: "Bird Dog",
                            sets: 3,
                            reps: 10
                        }
                    ]
                }
            ];
        }

        // Only show selected number of workout days
        workoutPlan = workoutPlan.slice(0, workoutDays);

        res.json({
            success: true,

            user: {
                id: user._id.toString(),
                name: user.name,
                goal: goal,
                fitnessLevel: fitnessLevel,
                workoutDays: workoutDays
            },

            workoutPlan: workoutPlan
        });

    } catch (error) {
        console.error("Workout error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to generate workout plan"
        });
    }
};

module.exports = {
    getWorkoutPlan
};