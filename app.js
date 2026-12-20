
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
    console.log('Start button clicked');
  });

  card.appendChild(heading);
  card.appendChild(text);
  card.appendChild(startButton);
  app.appendChild(card);
}

start();