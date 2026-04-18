class Persona {
  constructor(nombre, edad, pais) {
    this.nombre = nombre;
    this.edad = edad;
    this.pais = pais;
  }

  getInfo() {
    console.log(`Nombre: ${this.nombre}`);
    console.log(`Edad: ${this.edad}`);
    console.log(`País: ${this.pais}`);
  }
}

const persona1 = new Persona("Jose Perez", 29, "Colombia");
const persona2 = new Persona("Lauranne", 33, "Belgium");

console.log("Person1:");
persona1.getInfo();

console.log("\nPerson2:");
persona2.getInfo();
