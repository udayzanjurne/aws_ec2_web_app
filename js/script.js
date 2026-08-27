const button = document.getElementById("demoButton");
const message = document.getElementById("message");

button.addEventListener("click", function () {

    const currentTime = new Date().toLocaleString();

    message.textContent =
        "Application is working successfully! Time: " + currentTime;

});