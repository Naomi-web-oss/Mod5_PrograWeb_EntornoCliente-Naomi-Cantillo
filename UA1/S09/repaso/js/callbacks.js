//callback.js -  Del ciclo al callback.
//Listar con forEach.
cursos.forEach((cursos, i) => console.log(`${i + 1}. ${cursos.nombre}`));
//Precio con matricula con map.

const conMatricula2 = cursos.map((cursos) => {
  return cursos.precio + 10000;
});
//Nombres con nivel Inicial con filter y map encadenados.
const cursosFiltrado = cursos
  .filter((cursos) => cursos.nivel === "Inicial")
  .map((cursos) => cursos.nombre);

console.log("Inicial", cursosFiltrado.join(", "));
console.log("Con matrícula:", conMatricula2.join(", "));
