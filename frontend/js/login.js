const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const email =
        document.getElementById("email").value.trim();

    const password =
        document.getElementById("password").value;

    message.textContent = "Logging in...";
    message.style.color = "black";

    try {

        const response = await fetch(
            "http://localhost:5000/api/auth/login",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email,
                    password
                })
            }
        );

        const data = await response.json();

        if (response.ok) {

            message.textContent =
                "Login successful!";

            message.style.color = "green";

            // Save logged-in user
            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );

            setTimeout(() => {
                window.location.href =
                    "onboarding.html";
            }, 800);

        } else {

            message.textContent =
                data.message;

            message.style.color = "red";
        }

    } catch (error) {

        console.error("Login error:", error);

        message.textContent =
            "Unable to connect to server.";

        message.style.color = "red";
    }

});