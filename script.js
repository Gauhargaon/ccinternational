// Header scroll state
const header = document.querySelector('.site-header');
function onScroll(){
  if(window.scrollY > 12){ header.classList.add('is-scrolled'); }
  else{ header.classList.remove('is-scrolled'); }
}
window.addEventListener('scroll', onScroll);
onScroll();

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
if(navToggle){
  navToggle.addEventListener('click', () => {
    document.body.classList.toggle('nav-open');
    const expanded = document.body.classList.contains('nav-open');
    navToggle.setAttribute('aria-expanded', expanded);
  });
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => document.body.classList.remove('nav-open'));
  });
}

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
if('IntersectionObserver' in window && revealEls.length){
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('is-visible'));
}

// Contact form (static demo — replace action with real endpoint or mail service)
const contactForm = document.querySelector('#contact-form');
if(contactForm){
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    const note = document.querySelector('#form-status');
    note.textContent = 'Thanks — this is a demo form. Connect it to your email service or backend to start receiving real inquiries.';
    note.style.color = '#C6932F';
    contactForm.reset();
  });
}

//shared footer
document.addEventListener("DOMContentLoaded", function () {

  const footer = document.getElementById("shared-footer");

  if (footer) {
    fetch("footer.html")
      .then(response => {
        if (!response.ok) {
          throw new Error("Could not load footer.html");
        }
        return response.text();
      })
      .then(data => {
        footer.innerHTML = data;
      })
      .catch(error => {
        console.error("Footer loading error:", error);
      });
  }

});