const textInputField = document.querySelector('#text-input-field');
const lastKeyPressed = document.querySelector('#last-key-pressed');
const typedTextDisplay = document.querySelector('#typed-text-display');

// Evento de teclado
// keypress: cuando se presiona una tecla y se libera. No tiene en cuenta teclas de modificación (ctrl, alt, etc.)
textInputField.addEventListener('keypress', (event) => {
  console.log(event)
  console.log('keypress: ' + event.key);
});
// keydown: cuando se presiona una tecla
textInputField.addEventListener('keydown', (event) => {
  console.log('keydown: ' + event.key);
  lastKeyPressed.innerHTML = `Última tecla presionada: <em>${event.key}</em>`;
});
// keyup: cuando se libera una tecla
textInputField.addEventListener('keyup', (event) => {
  console.log('keyup: ' + event.key);
  typedTextDisplay.textContent = `Texto actual: ${textInputField.value}`;
});