const totalWorkouts =
    document.getElementById(
        "totalWorkouts"
    );

const currentStreak =
    document.getElementById(
        "currentStreak"
    );

const exercisesCompleted =
    document.getElementById(
        "exercisesCompleted"
    );

const weeklyPercentage =
    document.getElementById(
        "weeklyPercentage"
    );

const weeklyBar =
    document.getElementById(
        "weeklyBar"
    );

const motivationText =
    document.getElementById(
        "motivationText"
    );


// ===============================
// CHECK USER
// ===============================

const storedUser =
    localStorage.getItem("user");


if (!storedUser) {

    window.location.href =
        "login.html";

} else {

    const user =
        JSON.parse(storedUser);

    const userId =
        user.id || user._id;

    if (!userId) {

        localStorage.removeItem("user");

        window.location.href =
            "login.html";

    } else {

        loadProgress(userId);

    }
}


// ===============================
// LOAD PROGRESS
// ===============================

async function loadProgress(userId) {

    try {

        const response =
            await fetch(
                `http://localhost:5000/api/progress/${userId}`
            );


        const data =
            await response.json();


        if (!response.ok) {

            console.error(
                data.message
            );

            return;

        }


        const progress =
            data.progress;


        totalWorkouts.textContent =
            progress.totalWorkouts;


        currentStreak.textContent =
            progress.currentStreak;


        exercisesCompleted.textContent =
            progress.exercisesCompleted;


        weeklyPercentage.textContent =
            progress.weeklyProgress + "%";


        weeklyBar.style.width =
            progress.weeklyProgress + "%";


        // Motivation message

        if (
            progress.currentStreak >= 7
        ) {

            motivationText.textContent =
                "Amazing! You have a 7+ day streak! 🔥";

        }
        else if (
            progress.currentStreak > 0
        ) {

            motivationText.textContent =
                `Great job! You are on a ${progress.currentStreak} day streak! Keep going! 💪`;

        }
        else {

            motivationText.textContent =
                "Complete today's workout to start your streak! 🚀";

        }


    } catch (error) {

        console.error(
            "Progress error:",
            error
        );

    }

}