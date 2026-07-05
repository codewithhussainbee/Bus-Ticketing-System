document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    
    // Create simulated session object tracker
    BusSys.save('userSession', { email: email, status: 'Logged_In' });
    alert('Logged in securely.');
    window.location.href = 'index.html';
});