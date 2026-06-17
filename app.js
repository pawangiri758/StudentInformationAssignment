const messageEl = document.getElementById('message');
const buttonEl = document.getElementById('actionButton');

buttonEl.addEventListener('click', () => {
  messageEl.textContent = 'Nice! You clicked the button.';
  buttonEl.textContent = 'Clicked!';
  buttonEl.disabled = true;
  buttonEl.style.opacity = '0.8';
  console.log('Button was clicked');
});