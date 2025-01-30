// const principal = document.getElementById("principal");
const principal = document.querySelector("#principal");

// const parrafos = document.getElementsByTagName("p");
const parrafos = document.querySelectorAll("p");

// const clase = document.getElementsByClassName("pepe2");
const clase = document.querySelectorAll(".pepe2");

const pid = document.querySelector("#principal p#p1, #otro");

const ejecutar = () => {
  principal.onclick = adeu;

  for (let i = 0; i < 8; i++) {
    parrafos[i].onclick = hola;
  }

  parrafos[2].onclick = bgcolor;

  for (let i = 0; i < 2; i++) {
    clase[i].onmouseover = color;
  }

  pid.onclick = paraId;

  document.querySelector("button").onmouseover = foco;
  document.querySelector("button").onkeyup = detectar_tecla;

  // document.getElementsByClassName("pepe2").onmouseover = color;
};

const hola = (i) => {
  alert("HOLA");
};

const adeu = () => {
  alert("ADEU");
};

const paraId = () => {
  alert("Has clickado en un Id");
};

const foco = () => {
  document.querySelector("button").focus();
};

const detectar_tecla = (e) => {
  e.keyCode == 13
    ? alert("Has presionado la tecla ENTER")
    : alert("Has presionado cualquier otra tecla");
};

const bgcolor = () => {
  document.querySelector("#principal").style.backgroundColor = "red";
};

const color = () => {
  document.querySelector("#principal").style.backgroundColor = "gray";
};

window.onload = ejecutar;
