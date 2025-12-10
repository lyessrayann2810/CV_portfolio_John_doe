// Active le lien du menu selon la page
const current = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(link => {
  if (link.getAttribute('href') === current) {
    link.classList.add('active');
  }
});

// Année dynamique dans le footer
const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}
