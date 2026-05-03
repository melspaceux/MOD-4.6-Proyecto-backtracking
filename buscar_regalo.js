function buscarRegalo(regalos, nombreRegalo, index) {
    if (index === regalos.length) {
        return "El regalo no está en la lista";
    }

    if (regalos[index] === nombreRegalo) {
        return "El regalo " + nombreRegalo + " se encuentra en la posición " + index;
    }

    return buscarRegalo(regalos, nombreRegalo, index + 1);
}

const listaRegalos = ["Muñeca", "Carrito", "Pelota", "Videojuego", "Libro"];
const regaloBuscado = "Pelota";

console.log(buscarRegalo(listaRegalos, regaloBuscado, 0));
console.log(buscarRegalo(listaRegalos, "Bicicleta", 0));
