const exerciseList =
    document.getElementById("exerciseList");

const progressText =
    document.getElementById("progressText");

const progressBar =
    document.getElementById("progressBar");

const successMessage =
    document.getElementById("successMessage");


// =================================================
// CHECK USER
// =================================================

const storedUser =
    localStorage.getItem("user");


if (!storedUser) {

    window.location.href =
        "login.html";

}
else {

    const user =
        JSON.parse(storedUser);


    if (!user.id) {

        localStorage.removeItem("user");

        window.location.href =
            "login.html";

    }
    else {

        loadWorkout(user.id);

    }

}


// =================================================
// LOAD WORKOUT
// =================================================

async function loadWorkout(userId) {

    try {

        // First check saved workout

        const logResponse =
            await fetch(
                `http://localhost:5000/api/workout-log/${userId}`
            );


        const logData =
            await logResponse.json();


        if (
            logData.success &&
            logData.workout
        ) {

            displayExercises(
                logData.workout.exercises
            );

            return;

        }


        // If nothing saved,
        // get personalized workout

        const response =
            await fetch(
                `http://localhost:5000/api/workout/${userId}`
            );


        const data =
            await response.json();


        if (!response.ok) {

            showError(
                data.message ||
                "Unable to load workout"
            );

            return;

        }


        // Get today's day

        const todayWorkout =
            getTodayWorkout(
                data.workoutPlan
            );


        if (!todayWorkout) {

            showError(
                "No workout available."
            );

            return;

        }


        displayExercises(
            todayWorkout.exercises
        );


    }
    catch (error) {

        console.error(
            "Workout logger error:",
            error
        );


        showError(
            "Unable to connect to server."
        );

    }

}


// =================================================
// GET TODAY'S WORKOUT
// =================================================

function getTodayWorkout(workoutPlan) {

    const days = [

        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"

    ];


    const today =
        days[new Date().getDay()];


    let workout =
        workoutPlan.find(
            item =>
                item.day === today
        );


    // If today has no workout,
    // use first available day

    if (!workout) {

        workout =
            workoutPlan[0];

    }


    return workout;

}


// =================================================
// DISPLAY EXERCISES
// =================================================

function displayExercises(exercises) {

    exerciseList.innerHTML = "";


    window.currentExercises =
        exercises;


    exercises.forEach(
        (exercise, index) => {

            const card =
                document.createElement("div");


            card.className =
                "exercise-card";


            if (exercise.completed) {

                card.classList.add(
                    "completed"
                );

            }


            card.innerHTML = `

                <input
                    type="checkbox"
                    class="exercise-check"
                    id="exercise-${index}"
                    ${
                        exercise.completed
                        ? "checked"
                        : ""
                    }
                >


                <div class="exercise-info">

                    <h3>
                        ${exercise.name}
                    </h3>

                    <p>
                        ${exercise.sets}
                        sets ×
                        ${exercise.reps}
                        reps
                    </p>

                </div>


                <div class="exercise-status">

                    ${
                        exercise.completed
                        ? "✓ Completed"
                        : "Not completed"
                    }

                </div>

            `;


            const checkbox =
                card.querySelector(
                    ".exercise-check"
                );


            checkbox.addEventListener(
                "change",
                () => {

                    exercise.completed =
                        checkbox.checked;


                    if (
                        checkbox.checked
                    ) {

                        card.classList.add(
                            "completed"
                        );

                    }
                    else {

                        card.classList.remove(
                            "completed"
                        );

                    }


                    updateStatus(card);

                    updateProgress();

                }
            );


            exerciseList.appendChild(
                card
            );

        }
    );


    updateProgress();

}


// =================================================
// UPDATE STATUS
// =================================================

function updateStatus(card) {

    const checkbox =
        card.querySelector(
            ".exercise-check"
        );

    const status =
        card.querySelector(
            ".exercise-status"
        );


    if (checkbox.checked) {

        status.textContent =
            "✓ Completed";

    }
    else {

        status.textContent =
            "Not completed";

    }

}


// =================================================
// UPDATE PROGRESS
// =================================================

function updateProgress() {

    const exercises =
        window.currentExercises || [];


    if (exercises.length === 0) {

        progressText.textContent =
            "0%";

        progressBar.style.width =
            "0%";

        return;

    }


    const completed =
        exercises.filter(
            exercise =>
                exercise.completed
        ).length;


    const percentage =
        Math.round(
            (completed /
                exercises.length) * 100
        );


    progressText.textContent =
        percentage + "%";


    progressBar.style.width =
        percentage + "%";

}


// =================================================
// SAVE WORKOUT
// =================================================

async function saveWorkout() {

    const storedUser =
        localStorage.getItem("user");


    if (!storedUser) {

        window.location.href =
            "login.html";

        return;

    }


    const user =
        JSON.parse(storedUser);


    const exercises =
        window.currentExercises || [];


    if (exercises.length === 0) {

        alert(
            "No exercises available."
        );

        return;

    }


    try {

        const response =
            await fetch(
                "http://localhost:5000/api/workout-log",
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body:
                        JSON.stringify({

                            userId:
                                user.id,

                            exercises:
                                exercises

                        })

                }
            );


        const data =
            await response.json();


        if (!response.ok) {

            alert(
                data.message ||
                "Unable to save workout"
            );

            return;

        }


        successMessage.textContent =
            "✓ Workout saved successfully!";


        updateProgress();


    }
    catch (error) {

        console.error(
            "Save workout error:",
            error
        );


        alert(
            "Unable to connect to server."
        );

    }

}


// =================================================
// ERROR
// =================================================

function showError(message) {

    exerciseList.innerHTML = `

        <div class="loading">

            ${message}

        </div>

    `;

}