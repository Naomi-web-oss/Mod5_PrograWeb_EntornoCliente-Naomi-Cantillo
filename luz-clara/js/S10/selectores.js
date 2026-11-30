// selectores.js - Seis formas de buscar nodos (final de index.html)
//getElementById = un nodo por id, en cabecera.
const cabecera = document.getElementById("cabecera");
console.log(`Por id "cabecera": <${cabecera.tagName}>`);
//getElementByclassName = un nodo por clase, llamamos a la clase tarjeta.
const tarjetas = document.getElementsByClassName("tarjeta");
console.log(`Por clase "tarjeta": ${tarjetas.length} tarjetas`);
//getElementByTagname = un nodo por etiqueta - section. con el elemento length = a cuantas sesiones.
const secciones = document.getElementsByTagName("section");
console.log(`Por etiqueta <section>: ${secciones.length} secciones`);
//querySelector el primer modo que cumple el selector css - lo que primero que dice adentro de la clase .tarjeta. el primero que es titulo retrato
const titulo = document.querySelector(".tarjeta-titulo");
console.log(`El primer .tarjeta-titulo dice: ${titulo.textContent}`);
//querySelectorAll - lo que esta dentro de la clase tarjeta. todos los titulos retrato, producto, eventos, varios titulos de dicha clase que sean titulos.
const todos = document.querySelectorAll(".tarjeta-titulo");
todos.forEach((t) => console.log(`Título de tarjeta: ${t.textContent}`));
//querySelector - el texto que esta en el h1 de del id portada. con textContent en forma de texto.
const h1 = document.querySelector("#portada h1");
console.log(`El <h1> de la portada dice: ${h1.textContent}`);
