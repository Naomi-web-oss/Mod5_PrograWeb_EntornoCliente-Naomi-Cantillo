// nombre.js - Controles con el mismo name (final de contacto.html)
//getElementByName - los 3 botones de opcion con el name = "Lugar"
const lugares = document.getElementsByName("lugar");
console.log(`Opciones de "lugar": ${lugares.length}`);

//value es lo que el formulario envia por cada opcion.
lugares.forEach((r) => console.log(`value de una opción: ${r.value}`));

//Los textos que si se ven estan en las etiquetas.
const etiquetas = document.querySelectorAll(".opcion-etiqueta");
console.log(`Texto de la 1.ª opción: ${etiquetas[0].textContent}`);
