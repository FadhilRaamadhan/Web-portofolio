// Clear form before unload
window.onbeforeunload = () => {
  for (const form of document.getElementsByTagName("form")) {
    form.reset();
  }
};

const slider = document.querySelector('.portfolio-slider');
const items = document.querySelectorAll('.portfolio-item');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let index = 0;
const itemsToShow = 3;

function updateSlider() {
  const itemWidth = items[0].offsetWidth;
  slider.style.transform = `translateX(${-index * itemWidth}px)`;
}

const maxIndex = Math.ceil(items.length / itemsToShow) - 1;

nextBtn.addEventListener('click', () => {
  if (index < items.length - itemsToShow) {
    index++;
    updateSlider();
  }
});

prevBtn.addEventListener('click', () => {
  if (index > 0) {
    index--;
    updateSlider();
  }
});
