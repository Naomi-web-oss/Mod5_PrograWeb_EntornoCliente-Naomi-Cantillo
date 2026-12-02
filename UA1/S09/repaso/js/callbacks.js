//callback.js -  Del ciclo al callback.
//Listar con forEach.
cursos.forEach((cursos) => console.log(`${cursos.nombre}`));
//Precio con matricula con map.

cursos.map((cursos) => console.log("Con matrícula", cursos.precio + 10000));
//Nombres con nivel Inicial con filter y map encadenados.
cursos.filter((cursos) => console.log(cursos.nivel === "Inicial"));
