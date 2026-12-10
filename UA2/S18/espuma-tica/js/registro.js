// registro.js - Clase Registro (ESQUELETO DE APOYO)

// Reglas del negocio (constantes): ya están listas
const PRECIO_EXTRA = 1000;          // Aromatizante
const CANTIDAD_DESCUENTO = 3;      // desde esta cantidad hay descuento
const PORCENTAJE_DESCUENTO = 10;   // % de descuento

class Registro {
  constructor(cliente, item, cantidad, extra, fecha) {
    // Guarde los cinco datos en this. Pistas:
    this.cliente = cliente;
    this.item = item;
    this.cantidad = Number(cantidad);
    this.extra = extra;
    this.fecha = fecha || new Date().toISOString();
    // cantidad llega como texto → Number(cantidad)
    // fecha: si no viene, new Date().toISOString()
  }

  subtotal() {
    // precio del item × cantidad
    return this.item.precio * this.cantidad;
  }

  descuento() {
    // if: cantidad >= CANTIDAD_DESCUENTO →
    //     subtotal × PORCENTAJE / 100 (redondeado)
    // si no, 0
    if(this.cantidad >= CANTIDAD_DESCUENTO){

      return Math.round((this.subtotal() * PORCENTAJE_DESCUENTO) / 100);
    }else{
      return 0;
    }
  }

  total() {
    // subtotal - descuento + (PRECIO_EXTRA si extra es true; si no, 0)
    let precioextra;
    if(PRECIO_EXTRA === true){
       precioextra += PRECIO_EXTRA;
    }else{
      precioextra = 0;
    } 

    return this.subtotal() - this.descuento() + precioextra; 
  }

  resumen() {
    // "cliente · cantidad × nombre · ₡total · fecha"
    // Fecha: new Date(this.fecha).toLocaleDateString("es-CR")
    return `${this.cliente} . ${this.cantidad} x ${this.item.nombre} . ¢${this.total().toLocaleString} . ${new Date(this.fecha).toDateString(es-CR)}`
  }
}
