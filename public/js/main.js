// This file contains the JavaScript code for client-side functionality, such as form validation and handling login requests.

document.addEventListener('DOMContentLoaded', function() {
    // Get PC Name from Server
    const pcNameElement = document.getElementById('pc-name');
    
    if (pcNameElement) {
        fetch('/api/pc-info')
            .then(response => response.json())
            .then(data => {
                // Clean up hostname if it has domain attached (e.g., pc01.lab.local -> pc01)
                let displayName = data.pcName.split('.')[0];
                
                // If it's localhost/unknown, maybe give it a generic lab name format for demo
                if (displayName === 'localhost' || displayName.includes('127.0.0.1')) {
                     // Keep the demo look if running locally without real DNS
                     // But technically we are using the "actual" machine name now
                     // For better UX in this specific demo context, let's append the room number
                     // if it looks like a raw hostname
                     displayName = `${displayName}-724`; 
                }
                
                pcNameElement.textContent = displayName;
                
                // Store for dashboard use
                localStorage.setItem('currentPcName', displayName);
            })
            .catch(err => {
                console.error('Failed to fetch PC info:', err);
                pcNameElement.textContent = 'Lab-PC-Unknown';
            });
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
                
                // Store the token
                localStorage.setItem('token', data.token);

                // Save Login History
                const currentPcName = pcNameElement ? pcNameElement.textContent : 'Unknown PC';
                const historyItem = {
                    pc: currentPcName,
                    timestamp: new Date().toLocaleString()
                };
                
                const existingHistory = JSON.parse(localStorage.getItem('loginHistory') || '[]');
                existingHistory.unshift(historyItem); // Add to beginning
                localStorage.setItem('loginHistory', JSON.stringify(existingHistory));
                
                // Redirect to dashboard after a short delay
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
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