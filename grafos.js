class MapaDistritos {
    constructor() {
        this.distritos = new Map();
    }

    // Agrega el distrito al mapa si aún no existe
    agregarDistrito(nombre) {
        if (!this.distritos.has(nombre)) {
            this.distritos.set(nombre, []);
        }
    }

    // Agrega la conexión en ambos sentidos (ida y vuelta) evitando duplicados
    agregarConexion(origen, destino) {
        this.agregarDistrito(origen);
        this.agregarDistrito(destino);

        if (!this.distritos.get(origen).includes(destino)) {
            this.distritos.get(origen).push(destino);
        }
        if (!this.distritos.get(destino).includes(origen)) {
            this.distritos.get(destino).push(origen);
        }
    }

    // Carga automáticamente un objeto con la lista de adyacencia
    cargarDesdeObjeto(datos) {
        for (let [origen, vecinos] of Object.entries(datos)) {
            for (let destino of vecinos) {
                this.agregarConexion(origen, destino);
            }
        }
    }

    // Imprime todos los distritos y sus conexiones
    imprimirConexiones() {
        console.log("==== Conexiones entre Distritos ====");
        for (let [origen, vecinos] of this.distritos) {
            let listaVecinos = vecinos.join(" | ");
            console.log(`Desde ${origen} hacia [ ${listaVecinos || "sin conexiones"} ]`);
        }
    }
}

// Datos proporcionados
const conexionesLima = {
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

// Instancia y ejecución
let mapaLima = new MapaDistritos();
mapaLima.cargarDesdeObjeto(conexionesLima);
mapaLima.imprimirConexiones();