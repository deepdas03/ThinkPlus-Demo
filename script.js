window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.card-grid .card').forEach((card, i) => {
    card.style.visibility = 'hidden';
    setTimeout(() => {
      card.style.visibility = 'visible';
      card.classList.add('pop-card');
    }, 300 + i * 170);
  });
});
document.getElementById('formContact').addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('contactStatus').innerText = "Thank you! We'll get back to you soon.";
  setTimeout(() => {
    document.getElementById('contactStatus').innerText = "";
    document.getElementById('formContact').reset();
  }, 2400);
});

document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', function(e) {
    if(this.getAttribute('href').charAt(0) === "#") {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  });
});
