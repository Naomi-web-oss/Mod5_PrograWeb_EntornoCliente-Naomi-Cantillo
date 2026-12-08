//calculo.js - web worker:
//Un worker no puede usar document: recibe datos, calcula y responde.

//¿n es primo? Se prueba dividir entre 2,3,4... hasta la raìz de n.
function esPrimo(n) {
  if (n % d === 0) {
    return false;
  }
  return n > 1;
}

//onmessage: Llega el nùmero que enviò la pàgina (evento.data)
onmessage = (evento) => {
  const limite = evento.data;
  let primos = 0;
  for (let n = 2; n <= limite; n++) {
    if (esPrimo(n)) primos++;
  }
  postMessage(primos);
};
