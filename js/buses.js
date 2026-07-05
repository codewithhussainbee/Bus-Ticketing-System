const search = BusSys.get('search');
if(!search) window.location.href = 'index.html';

document.getElementById('routeTitle').innerText = `${search.from} to ${search.to}`;

const mockBuses = [
    { id: 201, name: "Titan Express AC", time: "08:00 AM - 12:00 PM", price: 30 },
    { id: 202, name: "Sleeper Luxury Liner", time: "04:30 PM - 09:00 PM", price: 45 }
];

const listContainer = document.getElementById('busList');
mockBuses.forEach(bus => {
    const el = document.createElement('div');
    el.className = 'bus-card';
    el.innerHTML = `
        <div><h3>${bus.name}</h3><p>Timeline: ${bus.time}</p></div>
        <div><h2 style="margin-bottom:0.5rem">$${bus.price}</h2>
        <button class="btn btn-primary" onclick="bookBus(${bus.id}, '${bus.name}', ${bus.price})">Select</button></div>
    `;
    listContainer.appendChild(el);
});

function bookBus(id, name, price) {
    BusSys.save('selectedBus', { id, name, price });
    window.location.href = 'seats.html';
}