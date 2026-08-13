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

const height =
    Number(
        userInfo.height
    ) / 100;

const bmi =
    (
        weight /
        (height * height)
    ).toFixed(1);

document.getElementById(
    "bmi"
).textContent = bmi;

document.getElementById(
    "calories"
).textContent =
    weight * 35;

document.getElementById(
    "progress"
).textContent =
    "100%";

document.getElementById(
    "streak"
).textContent =
    "7 Days";