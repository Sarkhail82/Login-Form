const form = document.getElementById("loginForm");
const toggleBtn = document.getElementById("toggleBtn");
const password = document.getElementById("password");

toggleBtn.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        toggleBtn.textContent = "Hide";
    } else {
        password.type = "password";
        toggleBtn.textContent = "Show";
    }
});

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;

    if (!email.includes("@")) {
        document.getElementById("message").textContent = "Invalid Email";
    } else {
        document.getElementById("message").style.color = "lightgreen";
        document.getElementById("message").textContent = "Login Successful";
    }
});