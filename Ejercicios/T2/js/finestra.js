window.onload = () => {
  document.title = window.name;
  setInterval(muestrahoracompletaysaluda, 1000);

  setTimeout(() => {
    cambiaURLdepaginapadre();
  }, 2000);
};

function muestrahoracompletaysaluda() {
  let hoy = new Date();
  let dospuntos = ":";

  let hora = rellenacampohorario(hoy.getHours());
  let minutos = rellenacampohorario(hoy.getMinutes());
  let segundos = rellenacampohorario(hoy.getSeconds());

  let saludo;
  if ("0000" <= hora + minutos && hora + minutos < "1200") {
    saludo = "Bon dia";
  } else if ("1200" <= hora + minutos && hora + minutos < "2000") {
    saludo = "Bona tarda";
  } else {
    saludo = "Bona nit";
  }

  document.querySelector(".saludo").innerHTML =
    hora + dospuntos + minutos + dospuntos + segundos + "<p>" + saludo + "</p>";
}

function rellenacampohorario(campohorario) {
  let resultadocampohorario = "00" + campohorario;
  return resultadocampohorario.substring(resultadocampohorario.length - 2);
}

function cambiaURLdepaginapadre() {
  const mensaje =
    "Ingresa la nueva URL que modificará a la página padre (Título=" +
    window.opener.document.title +
    ", URL actual=" +
    window.opener.document.URL +
    ")";

  const error =
    "ERROR: El texto ingresado no es una URL válida, vuelve a intentarlo. ";

  const pattern =
    /^(https?:\/\/)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/gi;

  let nuevaURLpaginapadre;

  do {
    nuevaURLpaginapadre = prompt(mensaje);
  } while (!pattern.test(nuevaURLpaginapadre));

  try {
    // Intentar cambiar la URL de la página padre
    window.opener.location.href = nuevaURLpaginapadre;
    alert("La URL de la página padre se ha cambiado correctamente.");
  } catch (error) {
    alert("Error al cambiar la URL: " + error.message);
  }
}

/* 
  GEMINI: 
  Problemas identificados:

    Expresión regular incompleta:
        La expresión regular "/^(http|https)://[a-z0-9.-]+.[a-z]{2,6}/" es demasiado restrictiva y podría rechazar URLs válidas.
        No permite:
            Subdominios con más de un nivel (ej: subdominio.dominio.com).
            Números en el TLD (ej: .co.uk).
            Caminos (ej: /ruta/a/un/archivo).
            Parámetros de consulta (ej: ?param1=valor1&param2=valor2).
            Fragmentos (ej: #anchor).

    Falta de validación al cambiar la URL:
        La función verifica la sintaxis de la URL, pero no garantiza que la URL sea accesible o que el cambio se realice correctamente.

    Falta de manejo de errores:
        No se manejan posibles errores al intentar modificar la URL de la página padre (ej: permisos, errores de red).

Sugerencias de mejora:

    Ampliar la expresión regular:
        Utilizar una expresión regular más flexible que permita una mayor variedad de URLs válidas. Por ejemplo: 

  const pattern =
    /^(https?:\/\/)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/gi;

    */
