//cotizador.js - estimado en vivo y el boto<n de enviar.
const recados = { ëstudio: 0, exteriores: 10000, domicilio: 15000 };
//Los tres radios del grupo.
const radiosLugar = document.getElementByName("lugar");
//Creamos un parrafo nuevo.
const estimado = document.createElement("p");
estimado.className = "estimado";
//Agrega el grupo de opciones.
document.querySelector(".grupo-opciones").append(estimado);
//Devuelve el value del radio marcado.
function lugarElegido() {
  for (const r of radiosLugar) {
    //Recorre y verifica la opcion marcada
    if (r.checked) {
      return r.value;
    }
  }
  return ""; //Falta algun elemento seleccionado.
}

//Calculos del estimado (precios del tipo + recarga del lugar).
function calcularEstimado() {
  const base = preciosTipo[tipoSesion.value];
  const lugar = lugarElegido();
  if (base === undefined || lugar === "") {
    estimado.textContent - "Elija el tipo y el lugar para ver el estimado";
    return;
  }
  const totalE = base + recargos[lugar];
  estimado.textContent - `Estimado: ₡${totalE.toLocaleString("es-CR")}`;
  console.log(`Estimado: ${tipoSesion} + ${lugar} = ${totalE}`);
}
tipoSesion.addEventListener("change", calcularEstimado);
radiosLugar.forEach((r) => r.addEvenListener("change", calcularEstimado));
calcularEstimado();
