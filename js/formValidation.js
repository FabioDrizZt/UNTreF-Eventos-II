const form = document.getElementById('registroForm');
const nombre = document.getElementById('nombre');
const email = document.getElementById('email');
const color = document.getElementById('color');
const exito = document.getElementById('exito');

// Spans de errores
const errorNombre = document.getElementById('errorNombre');
const errorEmail = document.getElementById('errorEmail');
const errorColor = document.getElementById('errorColor');
const errorIntereses = document.getElementById('errorIntereses');
const errorGenero = document.getElementById('errorGenero');

// Función para limpiar errores
function limpiarErrores() {
  [errorNombre, errorEmail, errorColor, errorIntereses, errorGenero, exito].forEach(span => span.textContent = '');
  /* errorNombre.textContent = '';
  errorEmail.textContent = '';
  errorColor.textContent = '';
  errorIntereses.textContent = '';
  errorGenero.textContent = '';
  exito.textContent = ''; */
  [nombre, email, color].forEach(input => input.classList.remove('fail','success'));
  /* 
  nombre.classList.remove('fail','success');
  email.classList.remove('fail','success');
  color.classList.remove('fail','success'); 
  */
}

// blur: Valida cuando se pierde el foco
// input: Valida cuando se escribe en el campo
// Submit: Valida cuando se envía el formulario

form.addEventListener('submit', function(event) {
  event.preventDefault();
  limpiarErrores();

  errores = false

  // Validar nombre
  if(nombre.value.trim() === "" || nombre.value.length < 3) {
    errorNombre.textContent = "El nombre es obligatorio y debe tener al menos 3 caracteres";
    nombre.classList.add('fail');
    errores = true;
  } else {
    nombre.classList.add('success');
  }
  
  // Validar email
  if(email.value.trim() === "") {
    errorEmail.textContent = "El email es obligatorio";
    email.classList.add('fail');
    errores = true;
  } else if(!email.value.includes("@")) {
    errorEmail.textContent = "El email debe contener @";
    email.classList.add('fail');
    errores = true;
  } else {
    email.classList.add('success');
  }

  // Validar color
  if(color.value === "") {
    errorColor.textContent = "Debes elegir un color";
    color.classList.add('fail');
    errores = true;
  } else {
    color.classList.add('success');
  }

  // Validar checkbox
  const checkboxes = document.querySelectorAll('input[name="intereses"]:checked');
  if(checkboxes.length === 0) {
    errorIntereses.textContent = "Selecciona al menos un interés";
    errores = true;
  }

  // Validar radio
  const radio = document.querySelector('input[name="genero"]:checked');
  if(!radio) {
    errorGenero.textContent = "Selecciona un género";
    errores = true;
  }


  if(!errores) {
    const intereses = Array.from(checkboxes).map(cb => cb.value);

    exito.textContent = `¡Registro exitoso! Nombre: ${nombre.value} Email: ${email.value} Color: ${color.value}
    checkboxes: ${intereses.join(', ')} radio: ${radio.value}`;
  }
})