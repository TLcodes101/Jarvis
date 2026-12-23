document.querySelector(".sign_up")?.addEventListener("click", () => {
    window.location.href = "signup.html";
});

document.querySelector(".sign_in")?.addEventListener("click", () => {
    window.location.href = "sign.html";
});

const API_URL = "https://opulent-goggles-wr5g695574w429jr9-8000.app.github.dev";

// ===================================
// LOGIN
// ===================================

const loginForm = document.getElementById("login-form");

if (loginForm) {

    loginForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const email = document.getElementById("login-email").value;
        const password = document.getElementById("login-password").value;
        const message = document.getElementById("login-message");

        message.textContent = "Logging in...";

        try {

            const response = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            const data = await response.json();

            if (response.ok) {

                sessionStorage.setItem(
                    "welcomeMessage",
                    data.Message
                );

                window.location.href = "dashboard.html";

            } else {

                message.textContent = data.detail;
            }

        } catch (error) {

            console.error(error);
            message.textContent = "Unable to connect to the server.";

        }

    });

}


// ===================================
// REGISTRATION
// ===================================

const registerForm = document.getElementById("register-form");

if (registerForm) {

    registerForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const username = document.getElementById("register-username").value;
        const email = document.getElementById("register-email").value;
        const password = document.getElementById("register-password").value;

        const message = document.getElementById("register-message");

        message.textContent = "Creating account...";

        try {

            const response = await fetch(`${API_URL}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    email: email,
                    password: password
                })
            });

            const data = await response.json();

            if (response.ok) {

                message.textContent = data.message;
                message.style.color = "green";

            } else {

                message.textContent = data.detail;
                message.style.color = "red";

            }

        } catch (error) {

            console.error(error);
            message.textContent = "Unable to connect to the server.";
            message.style.color = "red";

        }

    });

}
