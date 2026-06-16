const contador = document.getElementById("contador");
const sumar = document.getElementById("sumar");
const color = document.getElementById("color");

let valor = 0;

sumar.addEventListener("click", () => {
  valor++;
  contador.textContent = valor;
});
console.log(valor);
const colores = ["#1e1e2e", "#2d3142", "#3c096c", "#003049", "#1b4332"];
let i = 0;
color.addEventListener("click", () => {
  i = (i + 1) % colores.length;
  document.body.style.background = colores[i];
});
