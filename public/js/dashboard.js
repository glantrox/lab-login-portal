document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in (simple check for token)
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'index.html';
        return;
    }

    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('token');
            window.location.href = 'index.html';
        });
    }

    // Get PC Info from storage (set during login)
    const pcInfo = document.getElementById('pc-info');
    if (pcInfo) {
        const currentPcName = localStorage.getItem('currentPcName');
        if (currentPcName) {
            pcInfo.textContent = currentPcName;
        } else {
            // Fallback if accessed directly without login flow or storage cleared
            pcInfo.textContent = 'Unknown PC';
        }
    }

    // Load Login History
    const historyBody = document.getElementById('history-body');
    if (historyBody) {
        const history = JSON.parse(localStorage.getItem('loginHistory') || '[]');
        
        if (history.length === 0) {
            historyBody.innerHTML = '<tr><td colspan="3" style="text-align:center;">No login history found</td></tr>';
        } else {
            historyBody.innerHTML = history.map(item => `
                <tr>
                    <td>${item.pc}</td>
                    <td>${item.timestamp}</td>
                    <td><span class="status-success">Successful</span></td>
                </tr>
            `).join('');
        }
    }
});
