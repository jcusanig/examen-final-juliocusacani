// Estructura del grafo de distritos proporcionada
const grafoDistritos = {
    "La Molina": ["Ate", "San Borja", "Surco"],
    "Ate": ["La Molina", "Santa Anita", "San Luis"],
    "Santa Anita": ["Ate", "San Luis", "El Agustino"],
    "San Luis": ["Ate", "Santa Anita", "San Borja", "La Victoria"],
    "San Borja": ["La Molina", "San Luis", "Surco", "Surquillo"],
    "Surco": ["La Molina", "San Borja", "Barranco", "Chorrillos"],
    "Surquillo": ["San Borja", "Miraflores", "Barranco"],
    "Miraflores": ["Surquillo", "San Isidro", "Barranco"],
    "Barranco": ["Surco", "Surquillo", "Miraflores", "Chorrillos"],
    "Chorrillos": ["Surco", "Barranco"]
};

function buscarRutaMinimaBFS(grafo, origen, destino) {
    // Validación inicial por si el origen o destino no existen en el grafo
    if (!grafo[origen]) {
        console.log(`El distrito de origen [${origen}] no existe en la red.`);
        return null;
    }

    // Inicializar estructuras (basado en la lógica de bfs_camino_corto.js)
    let cola = []; // Cola (FIFO) para explorar los distritos por niveles
    let visitados = new Set(); // Conjunto para registrar distritos visitados y evitar bucles
    let predecesores = new Map(); // Guardamos quién descubrió a quién para reconstruir la ruta

    // Configurar el punto de partida
    cola.push(origen); // Encolar el distrito inicial
    visitados.add(origen); // Marcar como visitado
    predecesores.set(origen, null); // El origen no tiene predecesor

    let encontrado = false;

    // Bucle principal para explorar nivel por nivel (en anchura)
    while (cola.length > 0) {
        let distritoActual = cola.shift(); // Desencolar el primer elemento

        // Verificar si llegamos al destino
        if (distritoActual === destino) {
            encontrado = true;
            break;
        }

        // Obtener los distritos vecinos conectados (si es un nodo extremo sin lista propia, devuelve [])
        let vecinos = grafo[distritoActual] || [];

        for (let vecino of vecinos) {
            if (!visitados.has(vecino)) {
                visitados.add(vecino);
                predecesores.set(vecino, distritoActual);
                cola.push(vecino);
            }
        }
    }

    // Si se vació la cola y no se encontró el destino
    if (!encontrado) {
        console.log(`No hay ruta posible entre [${origen}] y [${destino}].`);
        return null;
    }

    // Reconstrucción de la ruta desde el destino hacia el origen
    let ruta = [];
    let actual = destino;

    while (actual !== null) {
        ruta.unshift(actual); // Insertar al inicio para ordenar de origen a destino
        actual = predecesores.get(actual);
    }

    // La cantidad de tramos (conexiones) es el total de distritos menos 1
    let tramos = ruta.length - 1;

    console.log(`Ruta más corta de [${origen}] a [${destino}]: ${ruta.join(" -> ")}`);
    console.log(`Cantidad mínima de tramos: ${tramos}`);

    return ruta;
}

// --- Ejemplos de ejecución ---
buscarRutaMinimaBFS(grafoDistritos, "La Molina", "Miraflores");
console.log("---");
buscarRutaMinimaBFS(grafoDistritos, "Ate", "Chorrillos");
console.log("---");
buscarRutaMinimaBFS(grafoDistritos, "Santa Anita", "San Isidro");