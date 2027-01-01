
function showLogin() {
    document.getElementById("registerForm").hidden = true;
    document.getElementById("loginForm").hidden = false;
    document.getElementById("message").textContent = "";
}

function showRegister() {
    document.getElementById("registerForm").hidden = false;
    document.getElementById("loginForm").hidden = true;
    document.getElementById("message").textContent = "";
}

document.getElementById("registerForm")
.addEventListener("submit", function(e) {
    e.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value
    };

    localStorage.setItem("student", JSON.stringify(student));

    showLogin();

    document.getElementById("loginEmail").value = student.email;
    document.getElementById("message").textContent =
        "Registration successful! Please login.";
});

document.getElementById("loginForm")
.addEventListener("submit", function(e) {
    e.preventDefault();

    const student = JSON.parse(localStorage.getItem("student"));
    const email = document.getElementById("loginEmail").value;

    if (!student || student.email !== email) {
        document.getElementById("message").textContent =
            "Please register first.";
        return;
    }

    document.querySelector(".auth-card").innerHTML = `
        <h2 id="welcome"></h2>
        <p>Welcome to CareerTrack!</p>
        <button class="main-btn" onclick="location.reload()">
            Logout
        </button>
    `;

    document.getElementById("welcome").textContent =
        "Welcome, " + student.name + "!";
});

