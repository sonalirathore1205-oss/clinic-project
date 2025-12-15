// Back to Top Button
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    backToTop.style.display = window.scrollY > 200 ? 'block' : 'none';
});
backToTop.addEventListener('click', () => {
    window.scrollTo({ top:0, behavior:'smooth' });
});

// Dark/Light Theme Toggle
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
}