//cursos.js - Clase curso.
class Cursos = {
constructor(nombre,precio,vacantes)
this.nombre = nombre;
this.precio = precio;
this.vacantes = vacantes;
}

inscribir(cantidad){
if(cantidad > this.vacantes){
return "<<Solo quedan", this.vacantes,"cupos>>";
}
else{
  cantidad - this.vacantes
  return "<<Inscritas", cantidad, "Quedan", this.vacantes
}
}

resumen(){
  return "<<nombre ·", this.precio, "·", this.vacantes, "cupos>>";
}

