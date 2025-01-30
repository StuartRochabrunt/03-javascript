/* 
8. Escriu un html que en obrir-se canviï el title que hagis posat al head de l'html per un altre que vulguis. Canvieu el color de fons de l'html de blanc a gris i el color del text que tingueu 
*/

document.title = "TITULO CAMBIADO DESDE JAVASCRIPT";
document.getElementById("container").className += " w3-gray w3-text-white";

/* 
9. Crea un nou document HTML amb un script que ens mostri l'amplada de pantalla, alt de pantalla, amplada útil, alt útil, i diagonal de pantalla en píxels. 
*/

let pixels = " pixels";

document.querySelector("#panel1").innerHTML =
  "Ancho de pantalla es " + screen.width + pixels;

document.querySelector("#panel2").innerHTML =
  "Altura de pantalla es " + screen.height + pixels;

document.querySelector("#panel3").innerHTML =
  "Ancho de pantalla útil es " + window.innerWidth + pixels;

document.querySelector("#panel4").innerHTML =
  "Altura de pantalla útil es " + window.innerHeight + pixels;

let diagonal = Math.round(
  Math.sqrt(Math.pow(screen.width, 2) + Math.pow(screen.height, 2))
);

document.querySelector("#panel5").innerHTML =
  "La diagonal de la pantalla es " + diagonal + pixels;

/* 
  11.Escriu un html que permeti obrir des d'un botó, una finestra controlada des de javascript, escrivint l'html necessari per mostrar un text amb les propietats utilitzades i un botó que permeti tancar la nova finestra.
*/

const boton11 = document.querySelector(".boton11");

boton11.addEventListener("click", clickenboton11);

function clickenboton11() {
  window.open("finestra2.html");
}
