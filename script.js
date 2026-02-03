const range = document.querySelector('.generator__input--length');
const output = document.querySelector('.generator__length-output');

range.addEventListener('input', () => {
  output.textContent = range.value;
});

const updateSlider = () => {
  const value =
    ((range.value - range.min) / (range.max - range.min)) * 100;

  range.style.background = `linear-gradient(
    to right,
    var(--color-green-200) ${value}%,
    var(--color-grey-900) ${value}%
  )`;
};

range.addEventListener('input', updateSlider);
updateSlider();