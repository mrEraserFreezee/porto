// JS UNTUK MENU MOBILE
const menuMobile = document.getElementById('menuMobile');
const navMobile = document.getElementById('navMobile');

// Toggle menu mobile
menuMobile.addEventListener('click', () => {
    navMobile.classList.toggle('tampil');
});

// Tutup menu ketika link diklik
const linksMobile = navMobile.querySelectorAll('a');
linksMobile.forEach(link => {
    link.addEventListener('click', () => {
        navMobile.classList.remove('tampil');
    });
});
