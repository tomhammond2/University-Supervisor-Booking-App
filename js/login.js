// Select elements
const loginForm = document.getElementById("login-form");
const loginButton = document.getElementById("login-form-submit");
const loginErrorMsg = document.getElementById("login-error-msg");

// Handle login
loginButton.addEventListener("click", (e) => {
    e.preventDefault(); // prevent form submission

    const username = loginForm.username.value.trim();
    const password = loginForm.password.value.trim();

    // Hide error initially
    loginErrorMsg.style.opacity = 0;

    if (username === "Supervisor" && password === "1234") {
        alert("You have successfully logged in.");
        window.location.href = 'SupervisorPage.html';
    } else if (username === "Student" && password === "1234") {
        alert("You have successfully logged in.");
        window.location.href = 'StudentPage.html';
    } else if (username === "Senior Tutor" && password === "1234") {
        alert("You have successfully logged in.");
        window.location.href = 'SeniorTutorPage.html';
    } else {
        loginErrorMsg.style.opacity = 1; // show error
    }
});
