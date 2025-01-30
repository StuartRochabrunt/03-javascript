let numeroinicial = parseFloat(
  prompt("Ingresa un número para calcular su factorial")
);

let factorial;
let numero;

factorial = 1;
numero = numeroinicial;
for (numero; numero > 0; numero--) {
  console.log("El número va descendiendo así con FOR: " + numero);
  factorial = factorial * numero;
}
console.log("Resultado Factorial de " + numero + " con FOR es " + factorial);

factorial = 1;
numero = numeroinicial;
while (numero > 0) {
  console.log("El número va descendiendo así con WHILE: " + numero);
  factorial = factorial * numero;
  numero--;
}
console.log("Resultado Factorial de " + numero + " con WHILE es " + factorial);

factorial = 1;
numero = numeroinicial;
do {
  console.log("El número va descendiendo así con DO WHILE: " + numero);
  factorial = factorial * numero;
  numero--;
} while (numero > 0);
console.log(
  "Resultado Factorial de " + numero + " con DO WHILE es " + factorial
);
