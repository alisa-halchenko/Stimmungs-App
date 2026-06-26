const buttons = document.querySelectorAll('.mood');
const output = document.getElementById('output');

function setMood(mood) {
  output.textContent = "Deine Stimmung heute: " + mood;
  localStorage.setItem("mood", mood);
}

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    setMood(btn.dataset.mood);
  });
});

window.addEventListener('load', () => {
  const saved = localStorage.getItem("mood");
  if (saved) {
    output.textContent = "Deine letzte Stimmung: " + saved;
  }
});

// Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
}
