class CuentaBancaria {
  constructor(numeroCuenta, nombreTitular, balance) {
    this.numeroCuenta = numeroCuenta;
    this.nombreTitular = nombreTitular;
    this.balance = balance;
  }
  depositar(cantidad) {
    this.balance += cantidad;
    console.log(`$${cantidad} depositado en la cuenta ${this.numeroCuenta}.`);
  }

  retirar(cantidad) {
    if (cantidad <= this.balance) {
      this.balance -= cantidad;
      console.log(`Retira $${cantidad} de la cuenta No: ${this.numeroCuenta}.`);
    } else {
      console.log(
        `Balance insuficiente en la cuenta No: ${this.numeroCuenta}.`,
      );
    }
  }

  transferir(cantidad, cuentaDestino) {
    if (cantidad <= this.balance) {
      this.balance -= cantidad;
      cuentaDestino.depositar(cantidad);
      console.log(
        `$${cantidad} transferidos de la cuenta No: ${this.numeroCuenta} a la cuenta No: ${cuentaDestino.numeroCuenta}.`,
      );
    } else {
      console.log(
        `Balance insuficiente en la cuenta No: ${this.numeroCuenta} para la transferencia.`,
      );
    }
  }

  mostrarBalance() {
    console.log(`Cuenta No ${this.numeroCuenta} balance: $${this.balance}`);
  }
}

const cuenta1 = new CuentaBancaria("91254654565", "Jose Perez", 2000000);
const cuenta2 = new CuentaBancaria("91254654566", "Andrea L", 3000000);

cuenta1.mostrarBalance();
cuenta2.mostrarBalance();

cuenta1.depositar(50000);
cuenta1.mostrarBalance();

cuenta1.retirar(20000);
cuenta1.mostrarBalance();

cuenta1.transferir(70000, cuenta2);
cuenta1.mostrarBalance();
cuenta2.mostrarBalance();
