class Producto {
  constructor(id, nombre, precio) {
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
  }

  calcularTotal(cantidad) {
    return this.precio * cantidad;
  }
}

class ProductoDeBelleza extends Producto {
  constructor(id, nombre, precio, garantia) {
    super(id, nombre, precio);
    this.garantia = garantia;
  }

  calcularTotal(cantidad) {
    const precioTotal = super.calcularTotal(cantidad);
    return precioTotal + this.garantia;
  }
}

const producto1 = new ProductoDeBelleza(1, "Jabon", 10000, 1);

const precioTotal = producto1.calcularTotal(3);

console.log(`Precio Total: $${precioTotal}`);
