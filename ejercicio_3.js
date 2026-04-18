class Vehiculo {
  constructor(marca, modelo, año) {
    this.marca = marca;
    this.modelo = modelo;
    this.año = año;
  }

  details() {
    console.log(`Marca: ${this.marca}`);
    console.log(`Modelo: ${this.modelo}`);
    console.log(`Año: ${this.año}`);
  }
}

class Carro extends Vehiculo {
  constructor(marca, modelo, año, puertas) {
    super(marca, modelo, año);
    this.puertas = puertas;
  }

  details() {
    super.details();
    console.log(`Puertas: ${this.puertas}`);
  }
}

const vehiculo = new Vehiculo("Hyundai", "Accent", 2010);

console.log("Detalles del Vehiculo:");
vehiculo.details();

const carro = new Carro("Hyundai", "Tucson", 2024, 4);

console.log("\nDetalles del Carro:");
carro.details();
