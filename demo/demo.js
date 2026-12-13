const counters = document.querySelectorAll('[data-count]');
const announcement = document.querySelector('#announcement');
let lettersSent = 0;

document.querySelectorAll('[data-send]').forEach((button) => {
  button.addEventListener('click', () => {
    lettersSent += 1;
    const label = `已送 ${lettersSent} 封信`;
    counters.forEach((counter) => { counter.textContent = label; });
    announcement.textContent = label;
  });
});

document.querySelectorAll('[data-mail]').forEach((button) => {
  const dialog = document.getElementById(button.getAttribute('aria-controls'));
  button.addEventListener('click', () => dialog.showModal());
});
