const workoutGrid =
    document.getElementById("workoutGrid");

const userGoal =
    document.getElementById("userGoal");

const userLevel =
    document.getElementById("userLevel");

const userDays =
    document.getElementById("userDays");


// ==================== CHECK LOGIN ====================

const storedUser =
    localStorage.getItem("user");


if (!storedUser) {

    window.location.href =
        "login.html";

} else {

    const user =
        JSON.parse(storedUser);


    if (!user.id) {

        localStorage.removeItem("user");

        window.location.href =
            "login.html";

    } else {

        loadWorkout(user.id);

    }
}


// ==================== LOAD WORKOUT ====================

async function loadWorkout(userId) {

    try {

        const response =
            await fetch(
                `http://localhost:5000/api/workout/${userId}`
            );


        const data =
            await response.json();


        console.log(
            "Workout response:",
            data
        );


        if (!response.ok) {

            workoutGrid.innerHTML = `
                <div class="error-message">
                    ${data.message ||
                    "Unable to load workout plan"}
                </div>
            `;

            return;
        }


        // ==================== USER INFO ====================

        userGoal.textContent =
            formatGoal(data.user.goal);


        userLevel.textContent =
            formatText(
                data.user.fitnessLevel
            );


        userDays.textContent =
            data.user.workoutDays +
            " Days";


        // ==================== DISPLAY ====================

        displayWorkout(
            data.workoutPlan
        );


    } catch (error) {

        console.error(
            "Workout error:",
            error
        );


        workoutGrid.innerHTML = `
            <div class="error-message">
                Unable to connect to server.
            </div>
        `;
    }
}


// ==================== DISPLAY WORKOUT ====================

function displayWorkout(workoutPlan) {

    workoutGrid.innerHTML = "";


    workoutPlan.forEach(
        function (workout) {

            const card =
                document.createElement("div");


            card.className =
                "workout-card";


            let exercisesHTML = "";


            workout.exercises.forEach(
                function (exercise) {

                    exercisesHTML += `

                        <div class="exercise">

                            <div class="exercise-info">

                                <h3>
                                    ${exercise.name}
                                </h3>

                                <p>
                                    Focus on proper form
                                </p>

                            </div>


                            <div class="exercise-stats">

                                <strong>
                                    ${exercise.sets}
                                    ×
                                    ${exercise.reps}
                                </strong>

                                <span>
                                    Sets × Reps
                                </span>

                            </div>

                        </div>

                    `;
                }
            );


            card.innerHTML = `

                <div class="day-header">

                    <h2>
                        ${workout.day}
                    </h2>

                    <div class="day-icon">
                        🏋️
                    </div>

                </div>

                ${exercisesHTML}

            `;


            workoutGrid.appendChild(card);

        }
    );
}


// ==================== GOAL ====================

function formatGoal(goal) {

    const goals = {

        muscle_gain:
            "Muscle Building",

        weight_loss:
            "Weight Management",

        fitness:
            "General Fitness",

        strength:
            "Strength"

    };


    return goals[goal] ||
        "Fitness";
}


// ==================== TEXT ====================

function formatText(text) {

    if (!text) {

        return "Not specified";

    }


    return text.charAt(0).toUpperCase()
        + text.slice(1);
}


// ==================== START WORKOUT ====================

function startWorkout() {

    alert(
        "Today's workout started! 💪"
    );

}