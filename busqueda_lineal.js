// Función de búsqueda lineal para encontrar un producto por su ID sin orden previo
function buscarProductoLineal(lista, idBuscado) {
    let iteraciones = 0;

    console.log(`Buscando producto con ID #${idBuscado} en el inventario...`);

    // Recorrido secuencial usando un bucle for
    for (let i = 0; i < lista.length; i++) {
        iteraciones++;
        let productoActual = lista[i];

        console.log(`Iteración ${iteraciones}: evaluando el ID [${productoActual.id}] (${productoActual.nombre})`);

        if (productoActual.id === idBuscado) {
            console.log(`¡Producto encontrado!`);
            console.log(`- ID: ${productoActual.id}`);
            console.log(`- Nombre: ${productoActual.nombre}`);
            console.log(`- Stock: ${productoActual.stock}`);
            console.log(`- Índice en el arreglo: ${i}`);
            console.log(`- Total de iteraciones: ${iteraciones}`);
            return productoActual;
        }
    }

    console.log(`El producto con ID #${idBuscado} no existe en el inventario (Total de iteraciones: ${iteraciones}).`);
    return -1;
}

// Arreglo de productos sin ningún orden particular
const inventario = [
    { id: 304, nombre: "Teclado mecánico", stock: 12 },
    { id: 118, nombre: "Mouse inalámbrico", stock: 25 },
    { id: 512, nombre: "Monitor 24 pulgadas", stock: 7 },
    { id: 209, nombre: "Cable HDMI", stock: 40 },
    { id: 450, nombre: "Webcam HD", stock: 15 }
];

// Ejemplo 1: Búsqueda exitosa
const respuesta = buscarProductoLineal(inventario, 209);

if (respuesta === -1) {
    console.log(`Resultado: No existe un producto con ese ID.`);
} else {
    console.log(`Resultado: El producto "${respuesta.nombre}" cuenta con ${respuesta.stock} unidades disponibles.`);
}

console.log("--------------------------------------------------");

// Ejemplo 2: Búsqueda de un producto inexistente
const respuestaFallida = buscarProductoLineal(inventario, 999);

if (respuestaFallida === -1) {
    console.log(`Resultado: No existe un producto con ese ID.`);
}