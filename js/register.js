document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Account created successfully! Switching over to authorization pipeline.');
    window.location.href = 'login.html';
});