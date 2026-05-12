// HELPER: Use your Laptop IP so your phone can connect
const IP_ADDRESS = '10.45.164.116'; 
const API_BASE = `http://${IP_ADDRESS}:8080/api`;

// --- LOGIN FUNCTION ---
async function handleLogin() {
    const userValue = document.getElementById('username').value;
    const passValue = document.getElementById('password').value;

    if (!userValue || !passValue) {
        alert("Please enter both username and password.");
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: userValue, password: passValue })
        });

        const result = await response.text();
        if (result === "success") {
            alert("Login Successful! Welcome to Glins Cravings.");
            window.location.href = "admin-dashboard.html";
        } else {
            alert("Invalid Username or Password.");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Connection failed! Check if your Laptop and Phone are on the same Wi-Fi.");
    }
}

// --- REGISTRATION FUNCTION ---
const signupBtn = document.getElementById('signup-btn');
if (signupBtn) {
    signupBtn.addEventListener('click', async function() {
        // ... (your data capture code here) ...

        try {
            const response = await fetch(`${API_BASE}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    fullName: fullName, 
                    username: username, 
                    password: rawPassword, 
                    role: role 
                })
            });

            const result = await response.text();

            if (result === "success") {
                alert("Account created successfully!");
                // THIS LINE MAKES IT AUTOMATICALLY GO TO LOGIN
                window.location.href = "login.html"; 
            } else {
                alert(result); // Shows "Username already exists!"
            }
            
        } catch (error) {
            console.error("Connection Error:", error);
            alert("Could not connect to the Java backend.");
        }
    });
}