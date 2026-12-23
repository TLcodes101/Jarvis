document.querySelector(".c1").addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.querySelector(".email").value;
    const password = document.querySelector(".password").value;

    try {
        const response = await fetch("BACKEND_URL/login", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        if (response.ok) {
            window.location.href = "nice.html";
        } else {
            document.querySelector("#error").textContent =
                "Incorrect email or password.";
        }
    } catch (error) {
        document.querySelector("#error").textContent =
            "Could not connect to the backend.";
    }
});