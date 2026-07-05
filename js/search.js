const form = document.getElementById('standaloneSearchForm') || document.getElementById('searchForm');

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const searchData = {
            from: document.getElementById('srcCity') ? document.getElementById('srcCity').value : document.getElementById('from').value,
            to: document.getElementById('destCity') ? document.getElementById('destCity').value : document.getElementById('to').value,
            date: document.getElementById('jDate') ? document.getElementById('jDate').value : document.getElementById('date').value
        };
        BusSys.save('search', searchData);
        window.location.href = 'buses.html';
    });
}