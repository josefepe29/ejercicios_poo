class Rectangulo {
  constructor(ancho, alto) {
    this.ancho = ancho;
    this.alto = alto;
  }

  area() {
    return this.ancho * this.alto;
  }

  perimeter() {
    return 2 * (this.ancho + this.alto);
  }
}

const rectangulo = new Rectangulo(20, 14);

const area = rectangulo.area();
const perimetro = rectangulo.perimeter();

console.log(`Area: ${area} u^2`);
console.log(`Perimetro: ${perimetro} u`);
