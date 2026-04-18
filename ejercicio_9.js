class Banco {
  constructor() {
    this.nombreDelBanco = "";
    this.sucursal = [];
  }
  agregarSucursal(sucursal) {
    this.sucursal.push(sucursal);
    console.log(`${sucursal} agregada exitosamente.`);
  }

  quitarSucursal(sucursal) {
    const index = this.sucursal.indexOf(sucursal);
    if (index !== -1) {
      this.sucursal.splice(index, 1);
      console.log(`Sucursal ${sucursal} eliminada exitosamente.`);
    } else {
      console.log(`Sucursal "${sucursal}" no existe.`);
    }
  }

  mostrarSucursales() {
    if (this.sucursal.length === 0) {
      console.log("No hay sucursales disponibles.");
    } else {
      console.log("Lista de sucursales:");
      this.sucursal.forEach((sucursal, index) => {
        console.log(`${index + 1}. ${sucursal}`);
      });
    }
  }
}

const banco = new Banco();

banco.agregarSucursal("Sucursal 1");
banco.agregarSucursal("Sucursal 2");
banco.agregarSucursal("Sucursal 3");

banco.mostrarSucursales();

banco.quitarSucursal("Sucursal 2");

banco.mostrarSucursales();
