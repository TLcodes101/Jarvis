document.querySelector(".sign_up").addEventListener("click", () => {
    window.location.href = "signup.html";
});

document.querySelector(".sign_in").addEventListener("click", () => {
    window.location.href = "sign.html";
});


/*
    BACKEND CONFIGURATION

    Replace this URL with your actual FastAPI
    Codespaces forwarded URL.

    Example:
    https://your-codespace-8000.app.github.dev
*/

<<<<<<< HEAD
const API_URL = "https://opulent-goggles-wr5g695574w429jr9-8000.app.github.dev/";
=======
const API_URL = "YOUR_BACKEND_URL";
>>>>>>> 8a59bc0 (Add login and registration frontend)


/*
    DISPLAY MESSAGES

    Updates the interface with success or error messages.
*/

function showMessage(element, message, type) {
    element.textContent = message;
    element.className = `message ${type}`;
}


/*
    LOGIN

    Sends the user's email and password to FastAPI.
*/

const loginForm = document.getElementById("login-form");

if (loginForm) {

    loginForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const email = document.getElementById("login-email").value.trim();
        const password = document.getElementById("login-password").value;

        const message = document.getElementById("login-message");
        const button = document.getElementById("login-button");

        button.disabled = true;
        button.textContent = "Signing in...";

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

            if (!response.ok) {
                throw new Error(
                    data.detail || "Login failed."
                );
            }

            showMessage(
                message,
                data.message || data.Message || "Login successful!",
                "success"
            );

        } catch (error) {

            showMessage(
                message,
                error.message === "Failed to fetch"
                    ? "Could not connect to the server. Check that the backend is running."
                    : error.message,
                "error"
            );

        } finally {

            button.disabled = false;
            button.textContent = "Sign in";

        }

    });

}


/*
    REGISTRATION

    Sends username, email and password to FastAPI.
*/

const registerForm = document.getElementById("register-form");

if (registerForm) {

    registerForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const username = document.getElementById("register-username").value.trim();
        const email = document.getElementById("register-email").value.trim();
        const password = document.getElementById("register-password").value;

        const message = document.getElementById("register-message");
        const button = document.getElementById("register-button");

        button.disabled = true;
        button.textContent = "Creating account...";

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

            if (!response.ok) {
                throw new Error(
                    data.detail || "Registration failed."
                );
            }

            showMessage(
                message,
                data.message || "Account created successfully!",
                "success"
            );

            registerForm.reset();

        } catch (error) {

            showMessage(
                message,
                error.message === "Failed to fetch"
                    ? "Could not connect to the server. Check that the backend is running."
                    : error.message,
                "error"
            );

        } finally {

            button.disabled = false;
            button.textContent = "Create account";

        }

    });

}