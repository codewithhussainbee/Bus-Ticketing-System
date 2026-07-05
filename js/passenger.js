document.getElementById('passengerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const current = BusSys.get('booking');
    current.passengerName = document.getElementById('pName').value;
    BusSys.save('booking', current);
    window.location.href = 'payment.html';
});