//pago.js - Vuelto de un pago.
const cuantas = prompt("¿Cuántas personas se inscriben?");
const pago = prompt("¿Con cuánto paga la persona?");
const pagado = prompt("¿Cuánto pagó?");
const totalPersona = 105000;

console.log(`Personas: ${Number(cuantas)}`);
//toLocaleString: separa miles pasa de 210000 a 210 000.
console.log(`A pagar: ${Number(pago).toLocaleString("es-CR")}`);

//toFixed sirve solo para mostrar, en este caso con dos decimales.
console.log(`Pagó: ${Number(pagado).toFixed(2)}`);
console.log(`Vuelto: ${Number(pagado - pago).toFixed(2)}`);
