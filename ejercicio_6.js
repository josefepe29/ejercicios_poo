class Empleado {
  constructor(nombre, salario) {
    this.nombre = nombre;
    this.salario = salario;
    console.log(`Nombre del Empleado: ${nombre}`);
    console.log(`Salario Mensual: $${salario}`);
  }

  salarioAnual() {
    return this.salario * 12;
  }
}

class Supervisor extends Empleado {
  constructor(nombre, salario, departamento) {
    super(nombre, salario);
    this.departamento = departamento;
  }

  salarioAnual() {
    const salarioBase = super.salarioAnual();
    const bonus = 0.1;
    console.log(`Bonus del 10%: ${bonus}`);
    return bonus * salarioBase + salarioBase;
  }
}

const supervisor1 = new Supervisor(
  "Jose Perez",
  5000000,
  "Desarrollo de Software",
);
const salarioAnual1 = supervisor1.salarioAnual();

console.log(`Supervisor: ${supervisor1.nombre}`);
console.log(`Departamento: ${supervisor1.departamento}`);
console.log(`Salario Anual: $${salarioAnual1}`);

const supervisor2 = new Supervisor(
  "Alexandra",
  5500000,
  "Ingeniería de Sistemas",
);
const salarioAnual2 = supervisor2.salarioAnual();

console.log(`Supervisor: ${supervisor2.nombre}`);
console.log(`Departamento: ${supervisor2.departamento}`);
console.log(`Salario Anual: $${salarioAnual2}`);
