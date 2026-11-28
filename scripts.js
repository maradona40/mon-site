// MENU MOBILE
const btn = document.getElementById('menu-btn');
const nav = document.getElementById('nav');

btn.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// FORMULAIRE - VERSION NETLIFY
const form = document.getElementById('form-contact');
const confirmation = document.getElementById('msg-confirmation');

form.addEventListener('submit', (e) => {
  const nom = document.getElementById('nom').value;
  confirmation.style.display = 'block';
  confirmation.textContent = '✅ Merci ' + nom + ' ! Envoi en cours...';
});