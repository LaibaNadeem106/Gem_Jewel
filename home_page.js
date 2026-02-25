document.addEventListener('DOMContentLoaded', function() {
  const track = document.querySelector('.slider-track');
  const slides = document.querySelectorAll('.slide');
  let currentIndex = 0;

  if (track && slides.length > 0) {
    const firstSlide = slides[0].cloneNode(true);
    track.appendChild(firstSlide);
    const totalSlides = slides.length;

    function moveSlider() {
      currentIndex++;
      track.style.transition = 'transform 0.5s ease-in-out';
      track.style.transform = `translateX(-${currentIndex * 100}%)`;

      if (currentIndex === totalSlides) {
        setTimeout(() => {
          track.style.transition = 'none';
          currentIndex = 0;
          track.style.transform = 'translateX(0)';
        }, 500);
      }
    }
    setInterval(moveSlider, 3000);
  }
});
