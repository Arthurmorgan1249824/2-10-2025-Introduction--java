let personas = [
  { nombre: "Luis", edad: 25 },
  { nombre: "Ana", edad: 32 },
  { nombre: "Carlos", edad: 28 }
];

for (let persona of personas) {
  if (persona.edad > 30) {
    console.log("Primera persona mayor de 30:", persona.nombre);
    break;
  }
}
