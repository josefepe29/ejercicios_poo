class Libro {
  constructor(titulo, autor, añoPublicacion) {
    this.titulo = titulo;
    this.autor = autor;
    this.añoPublicacion = añoPublicacion;
  }

  detalles() {
    console.log(`Titulo: ${this.titulo}`);
    console.log(`Autor: ${this.autor}`);
    console.log(`Año de Publicacion: ${this.añoPublicacion}`);
  }
}

class Ebook extends Libro {
  constructor(titulo, autor, añoPublicacion, precio) {
    super(titulo, autor, añoPublicacion);
    this.precio = precio;
  }

  detalles() {
    super.detalles();
    console.log(`Precio: $${this.precio}`);
  }
}

const ebook = new Ebook(
  "Cien años de Soledad",
  "Gabriel García Márquez",
  1979,
  150000,
);

ebook.detalles();
