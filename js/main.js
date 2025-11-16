// Generar números 0–99
const numerosContainer = document.getElementById("numeros");

// Modal
const modal = document.getElementById("modal");
const numTexto = document.getElementById("numSeleccionadoTexto");
const inputNombre = document.getElementById("nombre");
const inputApellido = document.getElementById("apellido");
const selectPago = document.getElementById("pago");
const btnGuardar = document.getElementById("guardar");
const btnCerrar = document.getElementById("cerrar");

let numeroSeleccionado = null;

// Cargar números desde localStorage
let ocupados = JSON.parse(localStorage.getItem("ocupados")) || [];

function generarNumeros() {
  numerosContainer.innerHTML = "";

  for (let i = 0; i <= 99; i++) {
    const div = document.createElement("div");
    div.classList.add("numero");

    if (ocupados.find(n => n.num == i)) {
      div.classList.add("ocupado");
      div.innerText = i;
    } else {
      div.innerText = i;

      div.addEventListener("click", () => abrirModal(i));
    }

    numerosContainer.appendChild(div);
  }
}

// Abrir modal
function abrirModal(num) {
  numeroSeleccionado = num;
  numTexto.innerText = "Número seleccionado: " + num;
  modal.style.display = "flex";
}

// Cerrar modal
btnCerrar.addEventListener("click", () => {
  modal.style.display = "none";
});

// Guardar compra
btnGuardar.addEventListener("click", () => {
  const nombre = inputNombre.value.trim();
  const apellido = inputApellido.value.trim();
  const pago = selectPago.value;

  if (!nombre || !apellido || !pago) {
    alert("Por favor completa todos los campos");
    return;
  }

  // Guardar comprador
  ocupados.push({
    num: numeroSeleccionado,
    nombre,
    apellido,
    pago
  });

  localStorage.setItem("ocupados", JSON.stringify(ocupados));

  // Limpiar
  inputNombre.value = "";
  inputApellido.value = "";
  selectPago.value = "";

  modal.style.display = "none";

  generarNumeros();
});

// Inicializar
generarNumeros();

