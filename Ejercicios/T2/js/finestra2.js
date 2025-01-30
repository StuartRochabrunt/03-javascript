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
