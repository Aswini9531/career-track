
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

function message(text) {
    document.getElementById("message").textContent = text;
}

async function hashPassword(password, salt) {
    const data = new TextEncoder().encode(salt + password);
    const hash = await crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(hash))
        .map(b => b.toString(16).padStart(2, "0"))
        .join("");
}

document.getElementById("registerForm")
.addEventListener("submit", async function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!name || password.length < 8) {
        message("Enter your name and an 8-character password.");
        return;
    }

    const key = "account-" + email.toLowerCase();
    if (localStorage.getItem(key)) {
        message("Email already registered. Please login.");
        return;
    }

    const salt = crypto.randomUUID();
    const passwordHash = await hashPassword(password, salt);

    const account = { name, email, salt, passwordHash };
    localStorage.setItem(key, JSON.stringify(account));

    showLogin();
    document.getElementById("loginEmail").value = email;
    message("Registration successful! Please login.");
});

document.getElementById("loginForm")
.addEventListener("submit", async function(e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const key = "account-" + email.toLowerCase();
    const account = JSON.parse(localStorage.getItem(key));

    if (!account) {
        message("Account not found. Please register first.");
        return;
    }

    const hash = await hashPassword(password, account.salt);

    if (hash !== account.passwordHash) {
        message("Incorrect password. Please try again.");
        return;
    }

    localStorage.setItem("student", JSON.stringify({
        name: account.name,
        email: account.email
    }));

    sessionStorage.setItem("loggedIn", "true");
    window.location.href = "home.html";
});
