function startTraining() {
    window.location.href = "signup.html";
}
fetch("http://localhost:5000/api/test")
    .then(response => response.json())
    .then(data => {
        console.log(data.message);
    })
    .catch(error => {
        console.log("Backend not connected");
    });