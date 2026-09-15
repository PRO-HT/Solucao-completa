// =============================================
// MENU MOBILE
// =============================================
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');

toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    nav.classList.toggle('open');
});

// Fecha o menu ao clicar em um link (MAS NÃO no dropdown toggle)
nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', (e) => {
        // Se clicou no botão "Serviços ▼", NÃO fecha o menu
        if (link.classList.contains('dropdown-toggle')) return;

        toggle.classList.remove('open');
        nav.classList.remove('open');
    });
});


// =============================================
// ANIMAÇÃO REVEAL
// =============================================
const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.service, .contact-section').forEach(el => obs.observe(el));


// =============================================
// DROPDOWN MOBILE
// =============================================
const dropdown = document.querySelector('.nav-dropdown');
const dropdownToggle = document.querySelector('.dropdown-toggle');

if (dropdownToggle) {
    dropdownToggle.addEventListener('click', (e) => {
        if (window.innerWidth <= 900) {
            e.preventDefault();
            e.stopPropagation(); // impede o evento de subir
            dropdown.classList.toggle('active');
        }
    });
}

// Fechar dropdown ao clicar fora (mobile)
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 900 && dropdown && !dropdown.contains(e.target)) {
        dropdown.classList.remove('active');
    }
});

// Quando clica num link dentro do dropdown, fecha o menu todo
dropdown.querySelectorAll('.dropdown-menu a').forEach(link => {
    link.addEventListener('click', () => {
        toggle.classList.remove('open');
        nav.classList.remove('open');
        dropdown.classList.remove('active');
    });
});
