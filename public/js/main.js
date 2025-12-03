// This file contains the JavaScript code for client-side functionality, such as form validation and handling login requests.

document.addEventListener('DOMContentLoaded', function() {
    // Simulate getting PC Name (In a real app, this might come from the server or local config)
    const pcNameElement = document.getElementById('pc-name');
    if (pcNameElement) {
        const roomNum = '724'; // Example Room
        const pcNum = Math.floor(Math.random() * 40) + 1; // Random PC Number 1-40
        const formattedPcNum = pcNum.toString().padStart(2, '0');
        pcNameElement.textContent = `PC${formattedPcNum}-${roomNum}`;
    }

    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('error-message');

    loginForm.addEventListener('submit', async function(event) {
        event.preventDefault();
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        if (username === '' || password === '') {
            errorMessage.textContent = 'Please fill in all fields.';
            return;
        }

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();

            if (response.ok) {
                errorMessage.style.color = 'green';
                errorMessage.textContent = 'Login Successful! Redirecting...';
                // In a real app, you'd redirect or store the token
                console.log('Token:', data.token);
            } else {
                errorMessage.style.color = 'red';
                errorMessage.textContent = data.message || 'Login failed';
            }
        } catch (error) {
            console.error('Error:', error);
            errorMessage.style.color = 'red';
            errorMessage.textContent = 'An error occurred. Please try again.';
        }
    });
});