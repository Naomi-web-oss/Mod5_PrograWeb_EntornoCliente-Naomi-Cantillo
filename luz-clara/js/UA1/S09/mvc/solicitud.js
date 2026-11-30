//Solicitud.js - El formulario crea reservas (final de contacto.html).
//El <form> esta dentro de <section> id-"solicitud">
const formulario = document.querySelector("·solicitud form");
//La lista Tipo sesion por medio de un select se puede seleccionar el id="Tipo".
const tipoSesion = document.getElementById("tipo");
//OBJETO que funciona como tabla de precios.
const precioTipo = { retrato: 45000, producto: 30000, eventos: 12000 };
//Crea un texto de ayuda.
const ayudaTipo = document.createElement("small");
//Coloca una clase para que se visualice igual que a las demas ayudas del formulario.
ayudaTipo.Tipo.className = "campo-ayuda";
//Agregar al selector padre.
tipoSesion.parentElement.append(ayudaTipo);
//callback
tipoSesion.addEventListener("chance", () => {
  const precio1 = precioTipo[tipoSesion.value];
  if (precio === undefined) {
    ayudaTipo.textContent = ""; //sin el precio se borra ayuda
    return;
  }
  ayudaTipo.textContent = `Desde ₡${precio1.toLocaleStrim("es-CR")}`;
});

/*submit se pulsa para enviar solicitud*/
formulario.addEventLisner("submit", (evento) => {
  /*Cancelar el envio normal.*/
  evento.preventDefault();
  const cliente1 = document.getElementById("nombre").value.trim();
  /*El value de la opcion elegida.*/
  const tipo = tipoSesion.value;
  /*El texto de la opcion elegida.*/
  const servicio = tipoSesion.selectedOptions[0].textContent;
  /*Registra la reserva reservas.reserva, llama al controlador y crea la reserva y se la */
  reservas.reserva(cliente1, servicio, precioTipo[tipo]);
  /*Redibuja la lista, el controlador entrega el modelo y el modelo a la vista.*/
  reservas.actualizar();
  formulario.reset(); /*Limpia el formulario para la proxima solicitud.*/
  /*Borrar la ayuda de precio*/
  ayudaTipo.textContent = "";
});
