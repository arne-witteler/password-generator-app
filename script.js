const range = document.querySelector('.generator__input--length');
const lengthOutput = document.querySelector('.generator__length-output');
const passwordOutput = document.querySelector('.generator__password');

const checkboxUppercase = document.querySelector('.generator__input--uppercase');
const checkboxLowercase = document.querySelector('.generator__input--lowercase');
const checkboxNumbers = document.querySelector('.generator__input--numbers');
const checkboxSymbols = document.querySelector('.generator__input--symbols');

const generateButton = document.querySelector('.generator__button');

const CHAR_SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+[]{}<>?,.'
};

const getActiveCharacters = () => {
  let characters = '';

  if (checkboxLowercase.checked) characters += CHAR_SETS.lowercase;
  if (checkboxUppercase.checked) characters += CHAR_SETS.uppercase;
  if (checkboxNumbers.checked) characters += CHAR_SETS.numbers;
  if (checkboxSymbols.checked) characters += CHAR_SETS.symbols;

  return characters;
};

const generatePassword = (length, characters) => {
  let password = '';

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    password += characters[randomIndex];
  }

  return password;
};

generateButton.addEventListener('click', () => {
  const length = parseInt(range.value, 10);
  const characters = getActiveCharacters();

  if (!characters) {
    passwordOutput.textContent = 'Select options';
    return;
  }

  const password = generatePassword(length, characters);
  passwordOutput.textContent = password;
});

const updateSlider = () => {
  const value =
    ((range.value - range.min) / (range.max - range.min)) * 100;

  range.style.setProperty('--progress', `${value}%`);
  lengthOutput.textContent = range.value;
};

updateSlider();

range.addEventListener('input', updateSlider);