document.addEventListener('DOMContentLoaded', function() {
    const history = BusSys.get('history');
    const booking = BusSys.get('booking');
    const receiptContainer = document.getElementById('ticketReceipt');

    if (!history || !booking || !receiptContainer) {
        // Safe redirection fallback if accessed outside layout sequencing patterns
        window.location.href = 'index.html';
        return;
    }

    // Capture newest addition element index offset pointer array mapping 
    const currentTicket = history[history.length - 1];

    receiptContainer.innerHTML = `
        <div class="row-item"><span>Ticket ID:</span><strong>${currentTicket.id}</strong></div>
        <div class="row-item"><span>Route Line:</span><strong>${currentTicket.route}</strong></div>
        <div class="row-item"><span>Date:</span><strong>${currentTicket.date}</strong></div>
        <div class="row-item"><span>Passenger Reference:</span><strong>${booking.passengerName}</strong></div>
        <div class="row-item"><span>Assigned Seats:</span><strong>${currentTicket.seats}</strong></div>
        <div class="row-item"><span>Transaction Amount:</span><strong>$${currentTicket.price}</strong></div>
    `;
});