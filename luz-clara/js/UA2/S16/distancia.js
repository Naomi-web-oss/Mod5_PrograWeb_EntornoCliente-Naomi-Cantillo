//distancia.js - ¿A que distancia estoy del estudio? contacto.html
//Creamos un boton y un parrafo
const zonaUbicacion = document.getElementById("ubicacion");
//boton nuevo
const botonDistancia = document.createElement("button");
botonDistancia.type = "button";
botonDistancia.className = "boton";
botonDistancia.textContent = "¿A que distancia estoy del estudio?";
const textoDistancia = document.createElement("p");
textoDistancia.className = "estimado";
//para que aparezca en la pagina.
zonaUbicacion.append(botonDistancia, textoDistancia);
//La ubicacion del estudio para calcular distancia.
let estudio = null; //{ Lat, lgn } del JSON
fetch("data/servicios.json")
  .then((respuesta) => respuesta.json())
  .then((datos) => {
    estudio = datos.ubicacion;
  });

//Distancia aproximada en KM
function kmEntrega(a, b) {
  const dLat = (a.lat - b.lat) * 111;
  const dLng = (a.lng - b.lng) * 111;
  return Math.sqrt(dLat * dLat + dLng * dLng);
}

//al hacer click para preguntar solo cuando se pide
botonDistancia.addEventListener("click", () => {
  textoDistancia.textContent = "Buscando su ubicaciòn...";
  //pedir ubicaciòn
  navigator.geolocation.getCurrentPosition(
    //funcion de exito, recibe la posicion.coords
    (posicion) => {
      const aqui = {
        lat: posicion.coords.latitude,
        ing: posicion.coords.longitude,
      };
      //calculo
      const km = kmEntrega(aqui, estudio).toFixed(1);
      textoDistancia.textContent = `Està a unos ${km} km del estudio.`;
    },
    //funcion de error
    (problema) => {
      textoDistancia.textContent =
        "no pudimos ubicarte. Revise el permiso o sin señal";
      console.log(`Error de ubicaciòn: ${problema.mensaje}`);
    },
  );
});
