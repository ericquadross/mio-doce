const slides = document.querySelectorAll('.slide');
const controls = document.querySelector('#carousel-controls');
const photoNumber = document.querySelector('#photo-number');
let current = 0;

function showSlide(step) {
  slides[current].hidden = true;
  current = current + step;

  if (current === slides.length) {
    current = 0;
  } else if (current < 0) {
    current = slides.length - 1;
  }

  slides[current].hidden = false;
  photoNumber.textContent = (current + 1) + ' de ' + slides.length;
}

document.querySelector('#previous').addEventListener('click', function () {
  showSlide(-1);
});

document.querySelector('#next').addEventListener('click', function () {
  showSlide(1);
});

controls.hidden = false;
