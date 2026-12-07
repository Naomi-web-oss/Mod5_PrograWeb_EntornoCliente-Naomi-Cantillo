//Catalogo.js - catàlogo de un JSON, con fetch y metodos de vectores.
//Select del filtro para leer el value y escuchar change.
const filtro = document.getElementById("filtro");
const listCat = document.getElementById("lista-catalogo");
const resumenCat = document.getElementById("resumen-catalogo");

//Vector vacio para llenarlo luego (los servicios cuando vengan del JSON).
let catalogo = [];
//Dibuja los servicios disponibles de la categoria elegida.
function mostrarCatalogo() {
  const elegidos = catalogo
    //Solo los elegidos con filter
    .filter((s) => s.disponible) //solo disponibles.
    .filter((s) => filtro.value === "todos" || s.categoria === filtro.value) //solo disponibles.
    //Ordenar por precio del màs barato al màs caro.
    .sort((a, b) => a.precio - b.precio); //De mayor a menor.
  //limpiar la lista para no acumular al cambiar el filtro.
  listCat.innerHTML = "";
  //crear un li por servicio.
  elegidos.forEach((s) => {
    const li = document.createElement("li");
    li.textContent = "${s.nombre} . ${s.precio.toLocalString(es-CR)}";
    listCat.append(li);
  });

  //Reduce: suma de precios - promedio.
  const suma = elegidos.reduce((total, s) => total + s.precio, 0);

  //promedio redondeado
  const promedio = Math.round(suma / elegidos.length);
  const prom = promedio.toLocaleString("es-CR");
  const n = elegidos.length;
  resumenCat.textContent = `${n} servicios . promedio  ₡${prom}`;
  //Id mostrados para comprobar por consola.
  const ids = elegidos.map((s) => s.id).join(", ");
  console.log(`Filtro ${filtro.value}: ${ids}`);
}

//fetch: pide el archivo JSOn: then dice que hacer cuando llegue.
fetch("data/servicios.json")
  .then((respuesta) => respuesta.json())
  .then((datos) => {
    //Llenar el vector catalogo.
    catalogo = datos.servicios; //El vector dentro del objeto.
    console.log(`Servicios recibidos: ${catalogo.length}`);
    //Llamada a la funcion.
    mostrarCatalogo();
  });
//filtrar en vivo.
filtro.addEventListener("change", mostrarCatalogo);
