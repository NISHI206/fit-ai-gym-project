const userInfo =
    JSON.parse(
        localStorage.getItem(
            "userInfo"
        )
    );

const weight =
    Number(
        userInfo.weight
    );

const calories =
    weight * 35;

const protein =
    weight * 2;

document.getElementById(
    "calories"
).textContent =
    calories + " kcal";

document.getElementById(
    "protein"
).textContent =
    protein + " g";
    
    
function goToStreak() {
    window.location.href = "streak.html";
}