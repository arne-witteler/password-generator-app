const range = document.querySelector('.generator__input--length');
const lengthOutput = document.querySelector('.generator__length-output');

const copyButton = document.querySelector('.generator__copy-button');
const copyFeedback = document.querySelector('.generator__copy-feedback');
const passwordOutput = document.querySelector('.generator__password');

const checkboxUppercase = document.querySelector('.generator__input--uppercase');
const checkboxLowercase = document.querySelector('.generator__input--lowercase');
const checkboxNumbers = document.querySelector('.generator__input--numbers');
const checkboxSymbols = document.querySelector('.generator__input--symbols');

const strengthText = document.querySelector('.generator__strength-level');
const strengthBars = document.querySelectorAll('.generator__strength-bar-item');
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
    passwordOutput.classList.remove('generator__password--active');
    copyButton.classList.remove('generator__copy-button--active');
    updateStrengthUI(null);
    return;
  }

  const password = generatePassword(length, characters);
  passwordOutput.textContent = password;
  passwordOutput.classList.add('generator__password--active');
  copyButton.classList.add('generator__copy-button--active');

  const optionsCount = [
    checkboxLowercase.checked,
    checkboxUppercase.checked,
    checkboxNumbers.checked,
    checkboxSymbols.checked
  ].filter(Boolean).length;

  const strength = calculateStrength(password, optionsCount);
  updateStrengthUI(strength);
});

const updateSlider = () => {
  const value =
    ((range.value - range.min) / (range.max - range.min)) * 100;

  range.style.setProperty('--progress', `${value}%`);
  lengthOutput.textContent = range.value;
};

updateSlider();

range.addEventListener('input', updateSlider);

copyButton.addEventListener('click', async () => {
  const password = passwordOutput.textContent;

  if (!password || password === 'Select options') return;

  try {
    await navigator.clipboard.writeText(password);

    copyFeedback.classList.add('generator__copy-feedback--visible');

    setTimeout(() => {
      copyFeedback.classList.remove('generator__copy-feedback--visible');
    }, 1500);
  } catch (err) {
    console.error('Copy failed', err);
  }
});

const calculateStrength = (password, optionsCount) => {
  if (password.length < 6 || optionsCount === 1) {
    return 'low';
  }

  if (password.length < 10 || optionsCount === 2) {
    return 'fair';
  }

  if (password.length < 14 || optionsCount === 3) {
    return 'medium';
  }

  return 'high';
};

const updateStrengthUI = (strength) => {
  strengthBars.forEach(bar => {
    bar.className = 'generator__strength-bar-item';
  });

  strengthText.textContent = '';

  switch (strength) {
    case 'low':
      strengthText.textContent = 'LOW';
      strengthBars[0].classList.add('active', 'red');
      break;

    case 'fair':
      strengthText.textContent = 'FAIR';
      strengthBars[0].classList.add('active', 'orange');
      strengthBars[1].classList.add('active', 'orange');
      break;

    case 'medium':
      strengthText.textContent = 'MEDIUM';
      strengthBars[0].classList.add('active', 'yellow');
      strengthBars[1].classList.add('active', 'yellow');
      strengthBars[2].classList.add('active', 'yellow');
      break;

    case 'high':
      strengthText.textContent = 'HIGH';
      strengthBars.forEach(bar =>
        bar.classList.add('active', 'green')
      );
      break;
  }
};