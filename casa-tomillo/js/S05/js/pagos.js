//pagos.js - Plan de pago.
const escrito = "Panaderia: masa madre";
const servicio = escrito.trim();
const sesion = new Date(2026, 10, 21); //21 de noviembre (mes 10).
const total = 105000;
const opciones = { style: "currency", currency: "CRC" };
const colones = new Intl.NumberFormat("es-CR", opciones);
const cuotas = 4;
console.log("Taller: ", servicio.toUpperCase());
console.log(
  "Inicia:",
  sesion.toLocaleDateString("es-CR", { dateStyle: "full" }),
);
console.log("Total:", colones.format(total));
console.log(cuotas, "cuotas de");

console.log("¿cuota exacta?");
console.log("Con", cuotas, "cuotas", Math.ceil(35000), "cada una");
