// app.js - Lavacar Espuma Tica (ESQUELETO DE APOYO)
// Complete cada sección en orden. Las pistas dicen QUÉ hacer;
// usted escribe el código.
// Pruebe con Live Server y la consola (F12) después de cada sección.

// ---------- Elementos de la página (YA ESTÁN LISTOS)
const filtro = document.getElementById("filtro");
const listaCatalogo = document.getElementById("lista-catalogo");
const resumenCatalogo = document.getElementById("resumen-catalogo");
const formulario = document.getElementById("formulario");
const cliente = document.getElementById("cliente");
const selItem = document.getElementById("item");
const cantidad = document.getElementById("cantidad");
const extra = document.getElementById("extra");
const estimado = document.getElementById("estimado");
const enviar = document.getElementById("enviar");
const listaRegistros = document.getElementById("lista-registros");
const textoUbicacion = document.getElementById("texto-ubicacion");
const botonUbicar = document.getElementById("ubicar");

// ---------- Datos
const CLAVE_REGISTROS = "espuma-tica.registros";
const CLAVE_UBICACION = "espuma-tica.ubicacion";
let catalogo = []; // se llena con el JSON
let registros = []; // objetos Registro

// Formato de colones: 18500 → "₡18 500"
const colones = (n) => `₡${n.toLocaleString("es-CR")}`;

//? switch: devuelve el nombre visible de cada categoría
function nombreCategoria(categoria) {
  //? Pista: switch (categoria) {
  switch (categoria) {
    case "lavado":
      return "Lavado";
    case "encerado":
      return "Encerado";
    case "interior":
      return "Interiores";
    default:
      return "Otra categoría";
  }
  //?   case "lavado": return "Lavado"; … default: … }
}

// ---------- 1. Catálogo
function mostrarCatalogo() {
  //? a) elegidos = catalogo.filter(…) según filtro.value ("todos" o categoría)
  const elegidos = catalogo.filter(
    (servicio) =>
      filtro.value === "todos" || servicio.categoria === filtro.value,
  );

  //? b) destacado = catalogo.find(…) con x.destacado
  const destacado = catalogo.find((servicio) => servicio.destacado === true);

  //? c) vaciar la lista (innerHTML = "") y recorrer elegidos con for…of:
  listaCatalogo.innerHTML = "";

  for (const servicio of elegidos) {
    //? crear un <li> con: nombre · categoría · precio
    const elemento = document.createElement("li");
    let texto = `${servicio.nombre} . ${nombreCategoria(servicio.categoria)} . ${colones(servicio.precio)}`;

    //? si NO está disponible: classList.add("agotado") y agregar " (agotado)"
    if (!servicio.disponible) {
      elemento.classList.add("agotado");
      texto += " (agotado)";
    }

    //? si es el destacado: classList.add("destacado") y prepend si no, append;
    if (destacado && servicio.codigo === destacado.codigo) {
      elemento.classList.add("destacado");
      texto += " 😍 RECOMENDADO";
      elemento.textContent = texto;
      listaCatalogo.prepend(elemento);
    } else {
      elemento.textContent = texto;
      listaCatalogo.append(elemento);
    }
  }

  //? d) disponibles = elegidos.filter(…); suma con reduce; promedio redondeado
  const disponibles = elegidos.filter((servicio) => servicio.disponible);
  const suma = disponibles.reduce(
    (acumulado, servicio) => acumulado + servicio.precio,
    0,
  );
  const promedio =
    disponibles.length > 0 ? Math.round(suma / disponibles.length) : 0;

  //? e) resumen: "N disponibles · promedio ₡X"
  resumenCatalogo.textContent = `${disponibles.length} disponibles . promedio ${colones(promedio)}`;
}

function llenarSelect() {
  //? Por cada disponible: crear <option> con value = codigo y texto = nombre (precio)
  selItem.innerHTML = "";

  const disponibles = catalogo.filter((servicio) => servicio.disponible);

  for (const servicio of disponibles) {
    const opcion = document.createElement("option");
    opcion.value = servicio.codigo;
    opcion.textContent = `${servicio.nombre} (${colones(servicio.precio)})`;
    selItem.append(opcion);
  }
}

// ---------- 2. Formulario
function registroDelFormulario() {
  //? Buscar el item elegido con find (codigo === selItem.value)
  const itemElegido = catalogo.find(
    (servicio) => servicio.codigo === selItem.value,
  );

  //? return new Registro(nombre sin espacios, item, cantidad, extra.checked)
  if (!itemElegido) {
    return null;
  }

  return new Registro(
    cliente.value.trim(),
    itemElegido,
    cantidad.value,
    extra.checked,
  );
}

function revisarFormulario() {
  //? nombreOk: al menos 3 letras (trim) · cantidadOk: Number(cantidad) >= 1
  const nombreLimpio = cliente.value.trim();
  const nombreOk = nombreLimpio.length >= 3;

  const cantidadOk = Number(cantidad.value) >= 1;

  //? classList.toggle("error", …) en el nombre si escribió algo muy corto
  cliente.classList.toggle("error", nombreLimpio.length > 0 && !nombreOk);

  //? enviar.disabled = … (apagado si algo no está bien)
  enviar.disabled = !(
    nombreOk &&
    cantidadOk &&
    catalogo.length > 0 &&
    selItem.value
  );
  const registro = registroDelFormulario();

  //? estimado: "Total estimado: ₡…" con registroDelFormulario().total()
  estimado.textContent = `Total estimado: ${colones(registro ? registro.total() : 0)}`;
}

// ---------- 3. Historial
function mostrarRegistros() {
  //? Vaciar la lista y crear un <li> por registro con r.resumen()
  listaRegistros.innerHTML = "";

  for (const registro of registros) {
    const elemento = document.createElement("li");
    elemento.textContent = registro.resumen();
    listaRegistros.append(elemento);
  }
}

function guardarRegistros() {
  //? localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros))
  localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros));
}

function cargarRegistros() {
  //? getItem → si es null, salir · JSON.parse → map(…) a new Registro(…)
  const datosGuardados = localStorage.getItem(CLAVE_REGISTROS);

  if (datosGuardados === null) {
    registros = [];
    return;
  }

  try {
    const datos = JSON.parse(datosGuardados);

    registros = datos.map(
      (dato) =>
        new Registro(
          dato.cliente,
          dato.item,
          dato.cantidad,
          dato.extra,
          dato.fecha,
        ),
    );
  } catch (error) {
    console.error("No se puedo leer el local storage", error);
    registros = [];
  }
}

//? Pista: evento "submit" del formulario: preventDefault, crear, push,
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  revisarFormulario();
  if (enviar.disabled) {
    return;
  }

  const nuevoRegistro = registroDelFormulario();
  registros.push(nuevoRegistro);

  //? guardar, mostrar, reset y revisarFormulario()
  guardarRegistros();
  mostrarRegistros();

  formulario.reset();
  revisarFormulario();
});

//? Pista: addEventListener "input" en cliente y cantidad;
cliente.addEventListener("input", revisarFormulario);
cantidad.addEventListener("input", revisarFormulario);

//? "change" en item, extra y filtro
selItem.addEventListener("change", revisarFormulario);
extra.addEventListener("change", revisarFormulario);
filtro.addEventListener("change", mostrarCatalogo);

// ---------- 4. Geolocalización
function mostrarUbicacion(ubicacion) {
  //? "Ubicación guardada: lat, lng · fecha"
  const fechaFormateado = new Date(ubicacion.fecha).toLocaleString("es-CR");
  textoUbicacion.textContent = `Ubicacion: ${ubicacion.lat}, ${ubicacion.lng} ${fechaFormateado}`;
}

//? Pista: click en #ubicar: revisar "geolocation" in navigator, getCurrentPosition(éxito, error). En el éxito: objeto { lat, lng, fecha }, setItem con JSON.stringify y mostrarUbicacion. En el error: el mensaje.

botonUbicar.addEventListener("click", () => {
  if (!("geolocation" in navigator)) {
    textoUbicacion.textContent = "NO está activada la localización";
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (posicion) => {
      const ubicacion = {
        lat: Number(posicion.coords.latitude.toFixed(4)),
        lng: Number(posicion.coords.longitude.toFixed(4)),
        fecha: new Date().toISOString(),
      };

      localStorage.setItem(CLAVE_UBICACION, JSON.stringify(ubicacion));

      mostrarUbicacion(ubicacion);
    },
    (error) => {
      textoUbicacion.textContent = `No se ubicó: ${error.message}`;
    },
  );
});

//? a) Si hay ubicación guardada, mostrarla
const ubicacionGuardada = localStorage.getItem(CLAVE_UBICACION);
if (ubicacionGuardada !== null) {
  try {
    mostrarUbicacion(JSON.parse(ubicacionGuardada));
  } catch (error) {
    console.error("NO hay ubicacio guardada", error);
    textoUbicacion.textContent = "No valido";
  }
}

//? b) cargarRegistros() y mostrarRegistros()
cargarRegistros();
mostrarRegistros();

//? c) fetch("data/servicios.json") → respuesta.json() →
fetch("data/servicios.json")
  .then((respuesta) => {
    return respuesta.json();
  })

  .then((datos) => {
    catalogo = datos.servicios;

    mostrarCatalogo();
    llenarSelect();
    revisarFormulario();
  })

  .catch((error) => {
    console.error("no se cargó el catálogo.");
    resumenCatalogo.textContent = "No se pudo cargar";
    enviar.disabled = true;
  });

//    catalogo = datos.servicios;
//    mostrarCatalogo(); llenarSelect(); revisarFormulario();
// ---------- Elementos de la página (YA ESTÁN LISTOS)
// Guardamos en constantes los elementos del HTML por su id para manipularlos luego.
const filtro = document.getElementById("filtro");
const listaCatalogo = document.getElementById("lista-catalogo");
const resumenCatalogo = document.getElementById("resumen-catalogo");
const formulario = document.getElementById("formulario");
const cliente = document.getElementById("cliente");
const selItem = document.getElementById("item");
const cantidad = document.getElementById("cantidad");
const extra = document.getElementById("extra");
const estimado = document.getElementById("estimado");
const enviar = document.getElementById("enviar");
const listaRegistros = document.getElementById("lista-registros");
const textoUbicacion = document.getElementById("texto-ubicacion");
const botonUbicar = document.getElementById("ubicar");

// ---------- Datos
// Claves únicas para guardar datos en localStorage sin chocar con otras apps.
const CLAVE_REGISTROS = "espuma-tica.registros";
const CLAVE_UBICACION = "espuma-tica.ubicacion";

let catalogo = []; // Aquí caerán los servicios que vengan de servicios.json
let registros = []; // Aquí guardaremos las instancias de la clase Registro

// Función auxiliar: recibe un número (ej. 18500) y lo devuelve formateado como colones en Costa Rica.
const colones = (n) => `₡${n.toLocaleString("es-CR")}`;

// Traduce el código interno de categoría (ej. "interior") a un texto legible para el usuario.
function nombreCategoria(categoria) {
  switch (categoria) {
    case "lavado":
      return "Lavado";
    case "encerado":
      return "Encerado";
    case "interior":
      return "Interiores";
    default:
      return "Otra categoría"; // Respaldo por si llega un valor inesperado
  }
}

// ---------- 1. Catálogo
function mostrarCatalogo() {
  // a) Filtra el catálogo según lo elegido en el <select id="filtro">.
  //    Si es "todos", pasa todos; si no, solo los que coincidan con esa categoría.
  const elegidos = catalogo.filter(
    (servicio) =>
      filtro.value === "todos" || servicio.categoria === filtro.value,
  );

  // b) Busca el primer (y en este caso único) servicio marcado con destacado: true.
  const destacado = catalogo.find((servicio) => servicio.destacado === true);

  // c) Limpia la lista visual antes de volver a pintarla (evita duplicados al filtrar).
  listaCatalogo.innerHTML = "";

  for (const servicio of elegidos) {
    // Creamos un <li> nuevo por cada servicio filtrado.
    const elemento = document.createElement("li");
    let texto = `${servicio.nombre} · ${nombreCategoria(servicio.categoria)} · ${colones(servicio.precio)}`;

    // Si el servicio no está disponible, agregamos clase CSS "agotado" y aclaramos en el texto.
    if (!servicio.disponible) {
      elemento.classList.add("agotado");
      texto += " (agotado)";
    }

    // Si es el servicio destacado, lo marcamos con clase "destacado" y lo ponemos arriba (prepend);
    // si no, lo agregamos al final (append).
    if (destacado && servicio.codigo === destacado.codigo) {
      elemento.classList.add("destacado");
      texto += " (destacado)";
      elemento.textContent = texto;
      listaCatalogo.prepend(elemento);
    } else {
      elemento.textContent = texto;
      listaCatalogo.append(elemento);
    }
  }

  // d) De los servicios mostrados, nos quedamos solo con los disponibles para sacar el promedio de precio.
  const disponibles = elegidos.filter((servicio) => servicio.disponible);
  const suma = disponibles.reduce(
    (acumulado, servicio) => acumulado + servicio.precio,
    0, // Valor inicial del acumulador en 0
  );
  // Evitamos dividir entre 0 si no hay disponibles (0 / 0 daría NaN).
  const promedio =
    disponibles.length > 0 ? Math.round(suma / disponibles.length) : 0;

  // e) Actualizamos el texto resumen del catálogo.
  resumenCatalogo.textContent = `${disponibles.length} disponibles · promedio ${colones(promedio)}`;
}

function llenarSelect() {
  // Limpia las opciones previas del <select id="item">.
  selItem.innerHTML = "";

  // Solo se pueden pedir servicios que estén disponibles.
  const disponibles = catalogo.filter((servicio) => servicio.disponible);

  for (const servicio of disponibles) {
    const opcion = document.createElement("option");
    opcion.value = servicio.codigo; // Valor interno que se enviará/buscará
    opcion.textContent = `${servicio.nombre} (${colones(servicio.precio)})`; // Texto visible
    selItem.append(opcion);
  }
}

// ---------- 2. Formulario
function registroDelFormulario() {
  // Busca en el catálogo el objeto completo del servicio seleccionado en el <select>.
  const itemElegido = catalogo.find(
    (servicio) => servicio.codigo === selItem.value,
  );

  // Si aún no hay catálogo cargado o no se encontró el ítem, devolvemos null para no romper nada.
  if (!itemElegido) {
    return null;
  }

  // Creamos un nuevo objeto Registro usando los valores actuales del formulario.
  // .trim() quita espacios en blanco al inicio y final del nombre.
  return new Registro(
    cliente.value.trim(),
    itemElegido,
    cantidad.value,
    extra.checked,
  );
}

function revisarFormulario() {
  // Validación 1: nombre con al menos 3 caracteres sin contar espacios extras.
  const nombreLimpio = cliente.value.trim();
  const nombreOk = nombreLimpio.length >= 3;

  // Validación 2: cantidad numérica de 1 o más.
  const cantidadOk = Number(cantidad.value) >= 1;

  // Si el usuario ya empezó a escribir algo pero es muy corto, activamos la clase "error".
  cliente.classList.toggle("error", nombreLimpio.length > 0 && !nombreOk);

  // El botón "enviar" queda deshabilitado (disabled = true) si falta alguna condición válida.
  enviar.disabled = !(
    nombreOk &&
    cantidadOk &&
    catalogo.length > 0 &&
    selItem.value
  );

  // Calculamos el registro actual para mostrar el total estimado en tiempo real.
  const registro = registroDelFormulario();
  estimado.textContent = `Total estimado: ${colones(registro ? registro.total() : 0)}`;
}

// ---------- 3. Historial
function mostrarRegistros() {
  // Limpia la lista del historial y vuelve a dibujar cada registro usando su método .resumen().
  listaRegistros.innerHTML = "";

  for (const registro of registros) {
    const elemento = document.createElement("li");
    elemento.textContent = registro.resumen();
    listaRegistros.append(elemento);
  }
}

function guardarRegistros() {
  // localStorage solo guarda texto, así que convertimos el arreglo con JSON.stringify.
  localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros));
}

function cargarRegistros() {
  const datosGuardados = localStorage.getItem(CLAVE_REGISTROS);

  // Si no había nada guardado antes, iniciamos con arreglo vacío.
  if (datosGuardados === null) {
    registros = [];
    return;
  }

  try {
    const datos = JSON.parse(datosGuardados);

    // IMPORTANTE: JSON.parse devuelve objetos planos sin métodos de clase.
    // Con .map(...) los convertimos de nuevo en instancias de Registro para poder usar .resumen() y .total().
    registros = datos.map(
      (dato) =>
        new Registro(
          dato.cliente,
          dato.item,
          dato.cantidad,
          dato.extra,
          dato.fecha,
        ),
    );
  } catch (error) {
    console.error("No se pudo leer el localStorage:", error);
    registros = [];
  }
}

// Evento al enviar el formulario.
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // Evita que la página se recargue y pierda el estado.
  revisarFormulario();

  if (enviar.disabled) {
    return;
  }

  const nuevoRegistro = registroDelFormulario();
  if (!nuevoRegistro) {
    return;
  }

  registros.push(nuevoRegistro); // Agrega al historial en memoria
  guardarRegistros(); // Persiste en localStorage
  mostrarRegistros(); // Actualiza la lista en pantalla

  formulario.reset(); // Limpia los campos del formulario
  revisarFormulario(); // Recalcula estado y estimado tras limpiar
});

// Escuchamos cambios en tiempo real para validar y actualizar el estimado al instante.
cliente.addEventListener("input", revisarFormulario);
cantidad.addEventListener("input", revisarFormulario);
selItem.addEventListener("change", revisarFormulario);
extra.addEventListener("change", revisarFormulario);

// Cuando cambia el filtro de categoría, solo refrescamos el catálogo.
filtro.addEventListener("change", mostrarCatalogo);

// ---------- 4. Geolocalización
function mostrarUbicacion(ubicacion) {
  const fechaFormateada = new Date(ubicacion.fecha).toLocaleString("es-CR");
  textoUbicacion.textContent = `Ubicación guardada: ${ubicacion.lat}, ${ubicacion.lng} · ${fechaFormateada}`;
}

botonUbicar.addEventListener("click", () => {
  // Verificamos que el navegador soporte geolocalización.
  if (!("geolocation" in navigator)) {
    textoUbicacion.textContent = "La geolocalización no está disponible en este navegador.";
    return;
  }

  // Pedimos la posición actual: primer callback = éxito, segundo callback = error.
  navigator.geolocation.getCurrentPosition(
    (posicion) => {
      const ubicacion = {
        lat: Number(posicion.coords.latitude.toFixed(4)),
        lng: Number(posicion.coords.longitude.toFixed(4)),
        fecha: new Date().toISOString(),
      };

      localStorage.setItem(CLAVE_UBICACION, JSON.stringify(ubicacion));
      mostrarUbicacion(ubicacion);
    },
    (error) => {
      textoUbicacion.textContent = `No se pudo obtener la ubicación: ${error.message}`;
    },
  );
});

// ---------- Inicio (se ejecuta al cargar la página)
// a) Si ya había una ubicación guardada en localStorage, la mostramos al entrar.
const ubicacionGuardada = localStorage.getItem(CLAVE_UBICACION);
if (ubicacionGuardada !== null) {
  try {
    mostrarUbicacion(JSON.parse(ubicacionGuardada));
  } catch (error) {
    console.error("Ubicación guardada inválida:", error);
    textoUbicacion.textContent = "Ubicación guardada no válida";
  }
}

// b) Cargamos el historial guardado y lo pintamos en pantalla.
cargarRegistros();
mostrarRegistros();

// c) Pedimos el archivo JSON con fetch (es asíncrono: llega un poco después).
fetch("data/servicios.json")
  .then((respuesta) => respuesta.json()) // Convierte la respuesta HTTP a objeto JS
  .then((datos) => {
    // Solo cuando llegan los datos podemos pintar catálogo, llenar <select> y validar formulario.
    catalogo = datos.servicios;
    mostrarCatalogo();
    llenarSelect();
    revisarFormulario();
  })
  .catch((error) => {
    console.error("No se cargó el catálogo:", error);
    resumenCatalogo.textContent = "No se pudo cargar";
    enviar.disabled = true;
  });
