const numeros = [3, 5, 7, 9, 11];
const encontrado = numeros.find(n => n === 7);

if (encontrado) {
  console.log("Encontrado");
} else {
  console.log("No encontrado");
}
