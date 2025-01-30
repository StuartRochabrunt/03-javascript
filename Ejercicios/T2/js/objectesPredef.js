document.getElementById("item4").innerHTML = Number.MAX_VALUE;
document.getElementById("item6").innerHTML = Number.MIN_VALUE;
document.getElementById("item8").innerHTML = screen.height + " pixels";
document.getElementById("item10").innerHTML = screen.width + " pixels";
document.getElementById("item12").innerHTML = screen.availHeight + " pixels";
document.getElementById("item14").innerHTML = screen.availWidth + " pixels";

let urlcompleta = window.location.href;
document.getElementById("item16").innerHTML = urlcompleta;

let nombrepaginacompleta = window.location.pathname;
let nombrepaginaconextension = nombrepaginacompleta.substr(
  nombrepaginacompleta.lastIndexOf("/") + 1
);
document.getElementById("item18").innerHTML = nombrepaginaconextension;

let nombrepaginasinextension = nombrepaginaconextension.substring(
  0,
  nombrepaginaconextension.indexOf(".")
);

document.getElementById("item20").innerHTML = nombrepaginasinextension;
document.getElementById("item22").innerHTML = Math.round(Math.random() * 200);
document.getElementById("item24").innerHTML = navigator.userAgent;

let cookiesactivadas = navigator.cookieEnabled;

if (cookiesactivadas) {
  alert("Tienes las cookies activadas. Perfecto!");
} else {
  confirm("No tienes las cookies activadas, no puedes usar esta web!");
}

let tituloweb = prompt("Ingresa un título para la web");
while (tituloweb === null || tituloweb === "") {
  tituloweb = prompt("NO TE ESCAPES! Ingresa un título para la web");
}
document.title = tituloweb.toUpperCase();

let mensaje1 =
  "Ahora ingresa dos valores separados por comas. El primero será el TITULO de una ventana emergente y ha de tener entre 3 y 20 caracteres. El segundo será BARRA y debe ser 'yes' o 'no'";

let error1 = "(ERROR: NO HAS DIGITADO COMA QUE SEPARE A LOS 2 CAMPOS) ";
let error2 =
  "(ERROR: LA CANTIDAD DE CARACTERES DE CAMPO TÍTULO ES INCORRECTA) ";
let error3 = "(ERROR: EL CAMPO BARRA NO ES COMO TE HE SOLICITADO) ";

let textoingresado = prompt(mensaje1);
let titulo, barra;

while (true) {
  if (textoingresado.indexOf(",") == -1) {
    textoingresado = prompt(error1 + mensaje1);
  } else {
    titulo = textoingresado.substring(0, textoingresado.indexOf(",")).trim();
    barra = textoingresado.substring(textoingresado.indexOf(",") + 1).trim();

    if (3 > titulo.length || titulo.length > 20) {
      textoingresado = prompt(error2 + mensaje1);
    } else {
      if (barra.toLowerCase() !== "yes" && barra.toLowerCase() !== "no") {
        textoingresado = prompt(error3 + mensaje1);
      } else {
        break;
      }
    }
  }
}

window.open(
  "finestra.html",
  titulo,
  "titlebar=yes" +
    ",height=" +
    Math.floor(Math.random() * 400 + 50) +
    ",width=" +
    Math.floor(Math.random() * 400 + 50) +
    ",scrollbars=" +
    barra
);
