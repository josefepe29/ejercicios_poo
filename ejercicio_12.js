class Universidad {
  constructor(nombre) {
    this.nombre = nombre;
    this.facultad = [];
  }

  agregarFacultad(facultad) {
    this.facultad.push(facultad);
    console.log(`Facultad "${facultad}" agregada a ${this.nombre}.`);
  }

  quitarFacultad(facultad) {
    const index = this.facultad.indexOf(facultad);
    if (index !== -1) {
      this.facultad.splice(index, 1);
      console.log(`Facultad "${facultad}" removida de ${this.nombre}.`);
    } else {
      console.log(`Facultad "${facultad}" no existe en ${this.nombre}.`);
    }
  }

  mostrarFacultades() {
    console.log(`Facultades en ${this.nombre}:`);
    if (this.facultad.length === 0) {
      console.log("No hay facultades disponibles.");
    } else {
      this.facultad.forEach((facultad, index) => {
        console.log(`${index + 1}. ${facultad}`);
      });
    }
  }
}

const universidad = new Universidad("Universidad del Cauca");

universidad.mostrarFacultades();

universidad.agregarFacultad("Ingenieria Electronica y Telecomunicaciones");
universidad.agregarFacultad("Salud");
universidad.agregarFacultad("Educacion");
universidad.mostrarFacultades();

universidad.quitarFacultad("Educacion");
universidad.mostrarFacultades();

universidad.quitarFacultad("Salud");
