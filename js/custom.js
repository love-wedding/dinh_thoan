window.addEventListener('DOMContentLoaded', (event) => {
    const params = new URLSearchParams(window.location.search);
    const guestName = params.get('name');
    if (guestName) {
        const guestNameElement = document.getElementById('guest-name');
        if (guestNameElement) {
            guestNameElement.innerHTML = `Bạn ${guestName}<br>`;
        }
    }
});