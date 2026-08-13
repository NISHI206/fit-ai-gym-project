const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
);

if (userInfo) {

    document.getElementById("weight").textContent =
        userInfo.weight;

    document.getElementById("height").textContent =
        userInfo.height;

    document.getElementById("goal").textContent =
        userInfo.goal;

    document.getElementById("fitnessLevel").textContent =
        userInfo.fitnessLevel;

    document.getElementById("age").textContent =
        userInfo.age;

    document.getElementById("workoutDays").textContent =
        userInfo.workoutDays;

    const weight =
        Number(userInfo.weight);

    const height =
        Number(userInfo.height) / 100;

    const bmi =
        (
            weight /
            (height * height)
        ).toFixed(1);

    document.getElementById("bmi").textContent =
        bmi;

    if (bmi < 18.5) {

        document.getElementById(
            "bmiStatus"
        ).textContent =
            "Underweight";

    }

    else if (bmi < 25) {

        document.getElementById(
            "bmiStatus"
        ).textContent =
            "Normal";

    }

    else {

        document.getElementById(
            "bmiStatus"
        ).textContent =
            "Overweight";

    }

    document.getElementById(
        "todayWorkout"
    ).textContent =
        userInfo.goal;

    document.getElementById(
        "aiRecommendation"
    ).textContent =
        "Stay consistent and complete your workouts.";

}

function goToWorkout() {

    window.location.href =
        "workout.html";

}

document.getElementById(
    "logoutBtn"
).addEventListener(
    "click",
    function () {

        localStorage.removeItem(
            "user"
        );

        localStorage.removeItem(
            "userInfo"
        );

        window.location.href =
            "login.html";

    }
);