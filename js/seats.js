const bus = BusSys.get('selectedBus');
let selected = [];

const grid = document.getElementById('seatGrid');
for(let i=1; i<=16; i++) {
    const seat = document.createElement('div');
    seat.className = 'seat'; seat.innerText = `A${i}`;
    seat.onclick = () => {
        if(seat.classList.toggle('selected')) {
            selected.push(`A${i}`);
        } else {
            selected = selected.filter(s => s !== `A${i}`);
        }
        document.getElementById('seatsDisplay').innerText = selected.join(', ') || 'None';
        document.getElementById('costDisplay').innerText = selected.length * bus.price;
    };
    grid.appendChild(seat);
}

function confirmSeats() {
    if(!selected.length) return alert('Select seats first!');
    BusSys.save('booking', { seats: selected, total: selected.length * bus.price });
    window.location.href = 'passenger.html';
}