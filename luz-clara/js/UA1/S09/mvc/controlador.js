//controlador.js - CONTROLADOR:recibe la accion y coordina.
class ControladorReservas {
  constructor(modelo, vista) {
    //Recibe los objetos.
    this.modelo = modelo; //Guarda las dos partes en una propiedad.
    this.vista = vista;
  }
  reservar(cliente, servicio, precio) {
    const nueva = new Reserva(cliente, servicio, precio); //Crea una instancia y usa la clase modelo.
    if (!this.modelo.agregar(nueva)) {
      //! no logico, invierte el bolean.
      this.vista.error(`Precio invalido para ${cliente}`);
      //S13 si no hubo error. validar la reserva.
    } else {
      //Borrar aviso anterior.
      this.vista.limpiarAviso();
    }
  }
  actualizar() {
    //Usa las dos partes. toma los datos del modelo y se los entrega a la vista.
    this.vista.mostrar(this.modelo.lista);
    this.vista.mostrarIngresos(this.modelo.ingresos());
  }

  //NUEVO S15 Guardar: el vector del modelo, con texto JSON.
  //Metodo guardar.
  guardar() {
    //stringify para convertir el vector de objetos a texto.
    const texto = JSON.stringify(this.modelo.lista);
    //guardar en localStorage la clave y su texto.
    localStorage.setItem("luzclara.reservas", texto);
    //Cuantas claves se guardaron.
    console.log(`Guardadas: ${this.modelo.lista.length} reservas`);
  }

  //Las nuevas guardadas remplazan a las del inicio.
  //Nuevo metodo
  cargar() {
    const texto = localStorage.getItem("luzclara.reservas");
    //Validar por si no hay nada.
    if (texto === null) {
      return false;
    } //Nada todavia.
    //Tener objetos.
    const datos = JSON.parse(texto);
    //Vaciar el modelo para no duplicar datos.
    this.modelo.lista = []; //Vacia el MODELO.
    datos.forEach((r) => this.reservar(r.cliente, r.servicio, r.precio));
    return true;
  }
}
