class Forma {
  area() {
    throw new Error("El método area() debe ser implementado por las subclases");
  }
}

class Circulo extends Forma {
  constructor(radio) {
    super();
    this.radio = radio;
  }

  area() {
    return Math.PI * this.radio * this.radio;
  }
}

class Rectangulo extends Forma {
  constructor(ancho, alto) {
    super();
    this.ancho = ancho;
    this.alto = alto;
  }

  area() {
    return this.ancho * this.alto;
  }
}

const circulo1 = new Circulo(4);
const areaCirculo = circulo1.area();
console.log(`Area del circulo: ${areaCirculo}`);

const rectangulo1 = new Rectangulo(20, 14);
const areaRectangulo = rectangulo1.area();
console.log(`Area del rectangulo: ${areaRectangulo}`);
