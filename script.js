
// Ejemplo con for: pintar elementos de un arreglo
const frutas = ["Manzana", "Banana", "Cereza", "Durazno", "Uva"];
const listaFrutas = document.getElementById("listaFrutas"); // <ul>...</ul>

for (let i = 0; i < frutas.length; i++) {
  const li = document.createElement("li"); // <li></li>
  li.textContent = frutas[i]; // <li>Manzana</li>
  li.classList.add("list-group-item"); // <li class="list-group-item">Manzana</li>
  listaFrutas.appendChild(li);
    /* 
    <ul id="listaFrutas" class="list-group">
        <li class="list-group-item">Manzana</li>
        <li class="list-group-item">Banana</li>
        <li class="list-group-item">Cereza</li>
        <li class="list-group-item">Durazno</li>
        <li class="list-group-item">Uva</li>
    </ul>
    */
}

// Evento click
document.getElementById("btnClick").addEventListener("click", function () {
    document.getElementById("clickOutput").textContent = "¡Hiciste clic en el botón!";
    // cambiar de color el boton a verder
    //  en este caso podemos usar this para referirnos al elemento que disparó el evento
    this.classList.replace("btn-primary", "btn-success");
    // cambiar color con acceso directo al boton
    // document.getElementById("btnClick").classList.replace("btn-primary", "btn-success");
});

// Evento mouseover
document.getElementById("boxHover").addEventListener("mouseover", function () {
    this.textContent = "¡Estás encima!";
    this.classList.replace("bg-secondary", "bg-success");
});
document.getElementById("boxHover").addEventListener("mouseout", function () {
    this.textContent = "Pasa el mouse por aquí";
    this.classList.replace("bg-success", "bg-secondary");
});

// Evento keyup
document.getElementById("inputTexto").addEventListener("keyup", function () {
    document.getElementById("inputOutput").textContent = this.value;
});

// Evento change
document.getElementById("selectColor").addEventListener("change", function () {
    document.getElementById("colorOutput").textContent = this.value ? this.value : "Ninguno";
});


// Evento submit
document.getElementById("formNombre").addEventListener("submit", function (event) {
    event.preventDefault(); // evita que se recargue la página
    const nombre = document.getElementById("inputNombre").value;
    document.getElementById("submitOutput").textContent =
        nombre ? `Hola, ${nombre}!` : "Por favor, escribe tu nombre.";
});
