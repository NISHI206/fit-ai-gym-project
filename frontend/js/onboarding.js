const form =
    document.getElementById(
        "onboardingForm"
    );

form.addEventListener(
    "submit",
    function (e) {

        e.preventDefault();

        const userInfo = {

            age:
                document.getElementById(
                    "age"
                ).value,

            height:
                document.getElementById(
                    "height"
                ).value,

            weight:
                document.getElementById(
                    "weight"
                ).value,

            goal:
                document.getElementById(
                    "goal"
                ).value,

            fitnessLevel:
                document.getElementById(
                    "fitnessLevel"
                ).value,

            workoutDays:
                document.getElementById(
                    "workoutDays"
                ).value

        };

        localStorage.setItem(
            "userInfo",
            JSON.stringify(userInfo)
        );

        window.location.href =
            "dashboard.html";

    }
);