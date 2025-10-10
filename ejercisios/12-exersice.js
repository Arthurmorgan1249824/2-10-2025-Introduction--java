const contarVocales = (str) => {
  let contador = 0;
  let vocales = "aeiouAEIOU";
  
  for (let letra of str) {
    if (vocales.includes(letra)) {
      contador++;
    }
  }

  return contador;
};

console.log(contarVocales("Hola Mundo")); // 4
