function cuentaRegresiva(numero) {
    if (numero < 0) {
        return;
    }

    console.log(numero);
    cuentaRegresiva(numero - 1);
}

cuentaRegresiva(5);
