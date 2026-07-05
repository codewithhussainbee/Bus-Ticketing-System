const current = BusSys.get('booking');
document.getElementById('payAmt').innerText = current.total;

document.getElementById('payForm').addEventListener('submit', function(e) {
    e.preventDefault();
    // Archive confirmation into Booking History storage logs
    let history = BusSys.get('history') || [];
    const search = BusSys.get('search');
    const bus = BusSys.get('selectedBus');
    
    history.push({
        id: 'BT-' + Math.floor(1000 + Math.random()*9000),
        route: `${search.from} ➔ ${search.to}`,
        date: search.date,
        seats: current.seats.join(', '),
        price: current.total
    });
    
    BusSys.save('history', history);
    window.location.href = 'ticket.html';
});