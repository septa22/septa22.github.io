// ===== Mobile Navigation Toggle =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Tutup menu setelah link diklik (untuk mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ===== Contact Form Sederhana (Feedback tanpa server) =====
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Mencegah refresh

    // Ambil nilai input
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (name && email && message) {
        // Tampilkan pesan sukses (simulasi)
        formFeedback.style.color = '#10b981';
        formFeedback.textContent = `Terima kasih, ${name}! Pesanmu telah terkirim (simulasi).`;
        contactForm.reset(); // Kosongkan form
    } else {
        formFeedback.style.color = '#ef4444';
        formFeedback.textContent = 'Harap isi semua bidang.';
    }
});