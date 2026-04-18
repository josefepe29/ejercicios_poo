class CuentaBancaria {
  constructor(numeroDeCuenta, balance) {
    this.accountNumber = numeroDeCuenta;
    this.balance = balance;
    console.log(`Numero de cuenta: ${numeroDeCuenta}`);
    console.log(`Balance: $${balance}`);
  }
  deposito(cantidad) {
    this.balance += cantidad;
    console.log(`Depositado: $${cantidad}`);
  }
  retiro(cantidad) {
    if (cantidad <= this.balance) {
      this.balance -= cantidad;
      console.log(`Retiro: $${cantidad}`);
    } else {
      console.log(`Quieres retirar: $${cantidad}`);
      console.log("Dinero insuficiente");
    }
  }
  mostrarBalance() {
    console.log(`Balance: $${this.balance}`);
  }
}
const account = new CuentaBancaria("9952664566587545", 15000);

account.deposito(5000);

account.retiro(4000);

account.mostrarBalance();

account.retiro(18000);

account.mostrarBalance();
