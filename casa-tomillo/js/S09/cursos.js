//cursos.js - Clase Curso.
class Curso {
  constructor(nombre2, precio2, vacantes2) {
    this.nombre = nombre2;
    this.precio = precio2;
    this.vacantes = vacantes2;
  }
  inscribir(cantidad) {
    if (cantidad < this.vacantes) {
      return console.log(`"<<Solo quedan",${this.vacantes}, "cupos>>"`);
    } else {
      -this.vacantes;
      return console.log(
        `"<<Inscritas",${cantidad}, "Quedan",${this.vacantes}">>"`,
      );
    }
  }
  resumen() {
    return `${this.nombre}, ${this.precio}. ${this.vacantes}`;
  }
}
