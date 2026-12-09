//principal.js - La pàgina: el mismo càlculo con y sin web worker

const limite = document.getElementById("limite");
const resultado = document.getElementById("resultado");
const contador = document.getElementById("contador");
let clics = 0;

//El botòn contador demuestra si la pàgina responde.
contador.addEventListener("click", () => {
  clics++;
  contador.textContent = `Clic aquì: ${clics}`;
});

//------------ PARTE A (ya està lista): SIN WORKER
function esPrimo(n) {
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) return false;
  }
  return n > 1;
}

document.getElementById("sin-worker").addEventListener("click", () => {
  let primos = 0;
  for (let n = 2; n <= Number(limite.value); n++) {
    if (esPrimo(n)) primos++;
  }
  const ms = Date.now() - inicio;
  resultado.textContent = `SIN worker ${primos} primos (${ms} ms)`;
  console.log(resultado.textContent);
});

//----------PARTE B
document.getElementById("con-worker").addEventListener("click", () => {
  const inicio = Date.now();
  resultado.textContent = "Calculando con worker...";
  const trabajador = new Worker("js/calculo.js");
  trabajador.onmessage = (evento) => {
    const ms = Date.now() - inicio;
    resultado.textContent = `CON worker: ${evento.data} primos (${ms})`;
    trabajador.terminate();
  };
  trabajador.postMessage(Number(limite.value));
  console.log("La pàgina sigue libre mientras el worker calcula");
});
