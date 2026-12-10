document.addEventListener("DOMContentLoaded", () => {
  const INTERVAL = 4000;

  const carousel = document.getElementById("heroCarousel");
  const track = document.getElementById("heroTrack");
  const slides = [...track.querySelectorAll(".hero-slide")];
  const dots = [...document.querySelectorAll("#heroDots .dot")];
  const titleEl = document.getElementById("heroCaptionTitle");
  const descEl = document.getElementById("heroCaptionDesc");

  let current = 0;
  let timer = null;

  const showSlide = (index) => {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;

    dots.forEach((dot, i) => dot.classList.toggle("active", i === current));

    const { title, desc } = slides[current].dataset;
    titleEl.textContent = title;
    descEl.textContent = desc;
  };

  const stopAuto = () => {
    clearInterval(timer);
    timer = null;
  };

  const startAuto = () => {
    stopAuto();
    timer = setInterval(() => showSlide(current + 1), INTERVAL);
  };

  // Klik dot indikator
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.slide));
      startAuto();
    });
  });

  // Jeda auto slide saat kursor di atas carousel
  carousel.addEventListener("mouseenter", stopAuto);
  carousel.addEventListener("mouseleave", startAuto);

  startAuto();
});