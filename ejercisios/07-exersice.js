let notas = [8, 7, 9, 6, 10];
let suma = 0;

for (let i = 0; i < notas.length; i++) {
  suma += notas[i];
}

let promedio = suma / notas.length;
console.log("Promedio:", promedio);
