document.addEventListener('DOMContentLoaded', function() {
    const history = BusSys.get('history') || [];
    const tableBody = document.getElementById('historyRows');
    
    if (!tableBody) return;

    if (history.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="5" style="text-align:center; color: #94a3b8; padding: 2rem;">No active reservations found under this profile.</td></tr>`;
        return;
    }

    tableBody.innerHTML = ''; // Wipe stale templates
    history.forEach(ticket => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${ticket.id}</strong></td>
            <td>${ticket.route}</td>
            <td>${ticket.date}</td>
            <td><span style="background: #eff6ff; color: var(--primary); padding: 0.25rem 0.5rem; border-radius:4px; font-size:0.85rem;">${ticket.seats}</span></td>
            <td><strong>$${ticket.price}</strong></td>
        `;
        tableBody.appendChild(tr);
    });
});