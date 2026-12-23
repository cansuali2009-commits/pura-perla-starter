
let answers = {};
let currentIndex = 0;
lastProgress = 0;

// Renders the welcome screen inside the main #app container.
function start() {
  const app = document.getElementById('app');
  app.textContent = '';

  const card = document.createElement('section');
  card.className = 'card';

  const heading = document.createElement('h2');
  heading.textContent = 'Пронајди ја твојата рутина за нега';

  const text = document.createElement('p');
  text.textContent = 'Одговори на неколку кратки прашања за да добиеш предлог-рутина со производи од Pura Perla.';

  const startButton = document.createElement('button');
  startButton.type = 'button';
  startButton.className = 'btn';
  startButton.textContent = 'Започни';
  startButton.addEventListener('click', () => {
    currentIndex = 0;
    lastProgress = 0;
    showQuestion();
  });

  card.appendChild(heading);
  card.appendChild(text);
  card.appendChild(startButton);
  app.appendChild(card);
}

// Displays the current question, its options, progress, and navigation buttons.
function showQuestion() {
  const app = document.getElementById('app');
  app.textContent = '';

  const question = QUESTIONS[currentIndex];

  const card = document.createElement('section');
  card.className = 'card';

  const progress = document.createElement('p');
  progress.className = 'progress';
  progress.textContent = `Прашање ${currentIndex + 1} од ${QUESTIONS.length}`;
  const progressTrack = document.createElement('div');
progressTrack.className = 'progress-track';
const progressFill = document.createElement('div');
progressFill.className = 'progress-fill';
progressFill.style.width = `${lastProgress}%`;
progressTrack.appendChild(progressFill);

const nextProgress = ((currentIndex + 1) / QUESTIONS.length) * 100;
setTimeout(() => {
  progressFill.style.width = `${nextProgress}%`;
}, 20);
lastProgress = nextProgress;

  const groupLabel = document.createElement('p');
  groupLabel.className = 'group-label';
  groupLabel.textContent = question.group;

  const heading = document.createElement('h2');
  heading.textContent = question.text;

  const optionsBox = document.createElement('div');
  optionsBox.className = 'options';

  const errorMsg = document.createElement('p');
  errorMsg.className = 'error-msg';

  question.options.forEach((option) => {
    const btn = createOptionButton(question, option, errorMsg);
    optionsBox.appendChild(btn);
  });

  const nav = document.createElement('div');
  nav.className = 'nav-buttons';

  const backButton = document.createElement('button');
  backButton.type = 'button';
  backButton.className = 'btn btn-secondary';
  backButton.textContent = 'Назад';
  backButton.addEventListener('click', goBack);
  nav.appendChild(backButton);

  if (question.multiple) {
    const nextButton = document.createElement('button');
    nextButton.type = 'button';
    nextButton.className = 'btn';
    nextButton.textContent = 'Продолжи';
    nextButton.addEventListener('click', () => {
      const selected = answers[question.id];
      if (!selected || selected.length === 0) {
        errorMsg.textContent = 'Ве молиме изберете барем еден одговор.';
        return;
      }
      goNext();
    });
    nav.appendChild(nextButton);
  }

  card.appendChild(progress);
  card.appendChild(progressTrack);
  card.appendChild(groupLabel);
  card.appendChild(heading);
  card.appendChild(optionsBox);
  card.appendChild(errorMsg);
  card.appendChild(nav);
  app.appendChild(card);
}

// Creates one option button and connects its click behavior.
function createOptionButton(question, option, errorMsg) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'option-btn';
  btn.textContent = option.label;

  if (question.multiple) {
    const current = answers[question.id] || [];
    if (current.includes(option.value)) {
      btn.classList.add('selected');
    }

    btn.addEventListener('click', () => {
      errorMsg.textContent = '';
      toggleMultiAnswer(question.id, option.value, btn);
    });
  } else {
    if (answers[question.id] === option.value) {
      btn.classList.add('selected');
    }

    btn.addEventListener('click', () => {
      answers[question.id] = option.value;
      if (question.id === 'skinType' && option.value === 'normal') {
        showResult(answers);
        return;
      }
      goNext();
    });
  }

  return btn;
}

// Adds or removes an option value inside a multi-choice answer array.
function toggleMultiAnswer(questionId, value, button) {
  const current = answers[questionId] || [];

  if (current.includes(value)) {
    answers[questionId] = current.filter((item) => item !== value);
    button.classList.remove('selected');
  } else {
    answers[questionId] = [...current, value];
    button.classList.add('selected');
  }
}

// Moves to the next question or shows the result if it was the last one.
function goNext() {
  if (currentIndex + 1 < QUESTIONS.length) {
    currentIndex += 1;
    showQuestion();
  } else {
    showResult(answers);
  }
}

// Goes back to the previous question, or to the welcome screen from question 1.
function goBack() {
  if (currentIndex > 0) {
    currentIndex -= 1;
    showQuestion();
  } else {
    start();
  }
}

// Renders the recommended routine, product cards, missing-items note, and disclaimer.
function showResult(finalAnswers) {
  const routine = getRoutine(finalAnswers);
  const app = document.getElementById('app');
  app.textContent = '';

  const card = document.createElement('section');
  card.className = 'card';

  const heading = document.createElement('h2');
  heading.textContent = routine.id === 'basic'
    ? 'Твојата основна рутина'
    : `Твојата предлог-рутина (Сет ${routine.id})`;

  const list = document.createElement('div');
  list.className = 'product-list';

  routine.products.forEach((product) => {
    list.appendChild(createProductCard(product));
  });

  card.appendChild(heading);
  card.appendChild(list);

  if (routine.missing.length > 0) {
    const missingNote = document.createElement('p');
    missingNote.className = 'missing-note';
    missingNote.textContent = `Забелешка: следново сè уште не е достапно во продавницата — ${routine.missing.join(', ')}.`;
    card.appendChild(missingNote);
  }

  const disclaimer = document.createElement('p');
  disclaimer.className = 'disclaimer';
  disclaimer.textContent = 'Овој советник дава општи предлози за нега, не медицински совет. За проблеми со кожата, консултирајте дерматолог.';

  const restartButton = document.createElement('button');
  restartButton.type = 'button';
  restartButton.className = 'btn';
  restartButton.textContent = 'Почни одново';
  restartButton.addEventListener('click', () => {
    answers = {};
    currentIndex = 0;
    start();
  });

  card.appendChild(disclaimer);
  card.appendChild(restartButton);
  app.appendChild(card);
}

// Builds one product card with name, collection, orientation price, stock status, and shop link.
function createProductCard(product) {
  const item = document.createElement('article');
  item.className = 'product-card';

  const name = document.createElement('h3');
  name.className = 'product-name';
  name.textContent = product.name;

  const collection = document.createElement('p');
  collection.className = 'product-collection';
  collection.textContent = `Колекција: ${product.collection}`;

  const price = document.createElement('p');
  price.className = 'product-price';
  price.textContent = `Ориентациона цена: ${product.price} ден.`;

  item.appendChild(name);
  item.appendChild(collection);
  item.appendChild(price);

  if (!product.inStock) {
    const stockBadge = document.createElement('span');
    stockBadge.className = 'stock-badge';
    stockBadge.textContent = 'Не е на залиха';
    item.appendChild(stockBadge);
  }

  const link = document.createElement('a');
  link.className = 'product-link';
  link.href = product.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'Види на puraperla.mk';
  item.appendChild(link);

  return item;
}

// Converts the answers object into true/false flags matching FLAGS in rules.js.
function getFlags(answers) {
  const problems = answers.problems || [];

  return {
    oily: answers.skinType === 'oily',
    dry: answers.skinType === 'dry',
    tight: answers.afterWash === 'tight' || answers.afterWash === 'partly-tight',
    sensitive: answers.sensitivity === 'often' || answers.sensitivity === 'very',
    pores: problems.includes('pores'),
    peeling: problems.includes('dry-peeling'),
    spots: problems.includes('pigment-spots') || problems.includes('acne-marks'),
    blackheads: Boolean(answers.blackheads) && answers.blackheads !== 'no',
    acneRed: answers.acne === 'red',
    acneWhiteOrNone: answers.acne === 'white' || answers.acne === 'none',
    anyAcne: problems.includes('acne') || (Boolean(answers.acne) && answers.acne !== 'none'),
    under14: answers.age === 'under-14',
    over20: Boolean(answers.age) && answers.age !== 'under-14' && answers.age !== '14-20',
    shortRoutine: answers.routineTime === '2-3-min',
    longRoutine: answers.routineTime === '10-min'
  };
}
// Matches answers to the first fitting routine set (or BASIC_ROUTINE) and returns full product objects.
function getRoutine(answers) {
  let chosen = BASIC_ROUTINE;

  if (answers.skinType !== 'normal') {
    const flags = getFlags(answers);
    const match = ROUTINE_SETS.find((set) => {
      const hasAllNeeds = set.needs.every((flag) => flags[flag]);
      const hasNoMustNot = !set.mustNot.some((flag) => flags[flag]);
      return hasAllNeeds && hasNoMustNot;
    });

    if (match) {
      chosen = match;
    }
  }

  const products = chosen.products
    .map((id) => PRODUCTS.find((product) => product.id === id))
    .filter(Boolean);

  return {
    id: chosen.id,
    products,
    missing: chosen.missing || []
  };
}
start();