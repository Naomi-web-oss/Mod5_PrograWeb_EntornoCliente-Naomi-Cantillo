// dom.js - Recorre el árbol de nodos de index.html (al final del body)
//El tetxo esta dentro de la etiqueta title.
console.log(`Título de la página: ${document.title}`);
//Es el nodo <html>: la raìz de todos los elementos.
const raiz = document.documentElement;
console.log(`Raíz: ${raiz.tagName} · hijos: ${raiz.children.length}`);
//Accede al nodo <body>
const cuerpo = document.body;
//Recorre los hijos directos del body o saltandos los nodos llamados script.
for (const hijo of cuerpo.children) {
  if (hijo.tagName !== "SCRIPT") {
    //Muestra la etiqueta del hijo y su id (ejemplo: MAIN . id contenido.).
    console.log(`Hijo de <body>: ${hijo.tagName} · id ${hijo.id}`);
  }
}
//children 1 - segundo hijo de <body> (posicion 1 <main>)
const principal = cuerpo.children[1];
//parenElement sube un nivel: el padre de main es <body>
console.log(`Padre de <main>: ${principal.parentElement.tagName}`);
//parenelementchild baja un nivel al primer hijo de <main>
console.log(`Primer hijo de <main>: ${principal.firstElementChild.id}`);
//children.length hijos directos de main, secciones.
console.log(`Secciones dentro de <main>: ${principal.children.length}`);
