// Simula el envío del formulario de contacto (el contacto no tiene backend)
const contactForm = document.getElementById('contact-form');
const contactMessage = document.getElementById('contact-message');

// Solo se ejecuta en la página que tiene el formulario de contacto
if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    contactMessage.classList.add('visible');
  });
}