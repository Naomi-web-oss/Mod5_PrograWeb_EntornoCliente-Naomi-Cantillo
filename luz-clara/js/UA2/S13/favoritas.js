//favoritas.js - Marcar las obras favoritas con clases (final de galeria.html).
//Mosaico tiene 10 obras.
const figuras = document.querySelectorAll("#mosaico .pieza");

//Explorar las categorias.
const zonaCategorias = document.getElementById("categorias");
//Boton nuevo.
const botonFav = document.createElement("button");
//Tipo de boton.
botonFav.type = "button";
//Asigna dos clases.
botonFav.className = "etiqueta boton-favoritas";
//Texto del boton.
botonFav.textContent = "Ver solo favoritas";
//Lo pone en la pagina.
zonaCategorias.append(botonFav);

//Parrafo nuevo para contar cantidad de favoritas.
const contadorFav = document.createElement("p");
contadorFav.className = "seccion-entrada";
//Agregarlo.
zonaCategorias.append(contadorFav);

//Crear funcion favoritas para que lleve la cuenta.
function contarFavoritas() {
  const n = document.querySelectorAll("#mosaico .pieza.favorita").length;
  contadorFav.textContent = `Favoritas: ${n} de ${figuras.length}`;
  console.log(`Favoritas: ${n}`);
}

//Por medio de un clic agregamos y quitamos favoritas.
figuras.forEach((f) => {
  f.addEventListener("click", () => {
    //Marcar y desmarcar.
    f.classList.toggle("favorita");
    contarFavoritas();
  });
});

//Boton que pone o quita favoritas.
botonFav.addEventListener("click", () => {
  const mosaicoFav = document.getElementById("mosaico");
  const activo = mosaicoFav.classList.toggle("solo favoritas");
  botonFav.classList.toggle("activo", activo);
  //Texto del boton.
  botonFav.textContent = activo ? "Ver todas" : "Ver solo favoritas";
  console.log(`Solo favoritas: ${activo}`);
});
contarFavoritas();
