const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');

menuBtn?.addEventListener('click', () => {
  menu.classList.toggle('open');
});

document.querySelectorAll('#menu a').forEach(link => {
  link.addEventListener('click', () => menu.classList.remove('open'));
});

document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".hero-carousel .slide");
  let currentSlide = 0;

  if (!slides.length) return;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
  }

  showSlide(currentSlide);

  setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }, 5000);
});


function moveTimeline(index) {
    const track = document.getElementById('timelineTrack');
    const buttons = document.querySelectorAll('.nav-item');
    const nav = document.getElementById('timelineNav');

    if (!track) return;

    // 1. Solo movemos las fotos lateralmente
    track.style.transform = `translateX(-${index * 100}%)`;

    // 2. Solo cambiamos el color del botón
    buttons.forEach((btn, i) => {
        btn.classList.toggle('active', i === index);
    });

    // 3. Esto solo mueve la barrita de años horizontalmente si hay muchos, 
    // pero NO mueve la página hacia arriba ni abajo.
    const selectedBtn = buttons[index];
    if (selectedBtn && nav) {
        nav.scrollTo({
            left: selectedBtn.offsetLeft - (nav.offsetWidth / 2) + (selectedBtn.offsetWidth / 2),
            behavior: 'smooth'
        });
    }
}