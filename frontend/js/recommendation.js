const userInfo =
    JSON.parse(
        localStorage.getItem("userInfo")
    );

const recommendations =
    document.getElementById(
        "recommendations"
    );

if (userInfo) {

    let list = [];

    if (userInfo.goal === "Muscle Gain") {

        list = [
            "🍗 Increase protein intake",
            "🏋️ Focus on strength training",
            "😴 Sleep 8 hours daily",
            " for muscle recovery"
        ];

    } else if (userInfo.goal === "Weight Loss") {

        list = [
            "🏃 Increase cardio workouts",
            "🥗 Reduce sugar intake",
            "💧 Drink more water",
            " for better metabolism"
        ];

    } else {

        list = [
            "💧 Stay hydrated",
            "🚶 Walk daily",
            "🧘 Practice mindfulness",
            "🥗 Eating a balanced diet",
            " with fruits and vegetables"

        ];

    }

    list.forEach(item => {

        recommendations.innerHTML +=
            `<li>${item}</li>`;

    });

}
function goToDiet() {
    window.location.href = "diet.html";
}