/*
Sistema de logística y rutas entre distritos de Lima
Representado como un grafo no dirigido mediante una lista de adyacencia
*/

class RedDistritos {
    constructor() {
        this.distritos = new Map();
    }

    // Agrega un distrito al mapa si aún no existe
    agregarDistrito(nombre) {
        if (!this.distritos.has(nombre)) {
            this.distritos.set(nombre, []);
        }
    }

    // Registra una conexión directa bidireccional (ida y vuelta) entre dos distritos
    agregarConexion(distritoA, distritoB) {
        this.agregarDistrito(distritoA);
        this.agregarDistrito(distritoB);

        // Evita duplicados en la lista de adyacencia
        if (!this.distritos.get(distritoA).includes(distritoB)) {
            this.distritos.get(distritoA).push(distritoB);
        }
        if (!this.distritos.get(distritoB).includes(distritoA)) {
            this.distritos.get(distritoB).push(distritoA);
        }
    }

    // Consulta los vecinos de un distrito o retorna un mensaje si no existe
    obtenerConexiones(distrito) {
        if (!this.distritos.has(distrito)) {
            return `El distrito "${distrito}" no existe en el mapa.`;
        }
        return this.distritos.get(distrito);
    }

    // Imprime en consola la lista de adyacencia con el formato solicitado
    mostrarRed() {
        const entradas = [];
        for (let [distrito, vecinos] of this.distritos) {
            // Filtramos solo los 10 distritos principales solicitados en la salida
            if (this.esDistritoPrincipal(distrito)) {
                const vecinosFormateados = vecinos.map(v => `"${v}"`).join(", ");
                entradas.push(`"${distrito}": [${vecinosFormateados}]`);
            }
        }
        console.log(entradas.join(",\n"));
    }

    // Método auxiliar para mantener exacta la salida de los 10 distritos requeridos
    esDistritoPrincipal(distrito) {
        const principales = [
            "La Molina", "Ate", "Santa Anita", "San Luis", "San Borja",
            "Surco", "Surquillo", "Miraflores", "Barranco", "Chorrillos"
        ];
        return principales.includes(distrito);
    }
}

// --- Ejecución y registro de datos ---
const mapaLima = new RedDistritos();

// Conexiones de La Molina
mapaLima.agregarConexion("La Molina", "Ate");
mapaLima.agregarConexion("La Molina", "San Borja");
mapaLima.agregarConexion("La Molina", "Surco");

// Conexiones de Ate
mapaLima.agregarConexion("Ate", "Santa Anita");
mapaLima.agregarConexion("Ate", "San Luis");

// Conexiones de Santa Anita
mapaLima.agregarConexion("Santa Anita", "San Luis");
mapaLima.agregarConexion("Santa Anita", "El Agustino");

// Conexiones de San Luis
mapaLima.agregarConexion("San Luis", "San Borja");
mapaLima.agregarConexion("San Luis", "La Victoria");

// Conexiones de San Borja
mapaLima.agregarConexion("San Borja", "Surco");
mapaLima.agregarConexion("San Borja", "Surquillo");

// Conexiones de Surco
mapaLima.agregarConexion("Surco", "Barranco");
mapaLima.agregarConexion("Surco", "Chorrillos");

// Conexiones de Surquillo
mapaLima.agregarConexion("Surquillo", "Miraflores");
mapaLima.agregarConexion("Surquillo", "Barranco");

// Conexiones de Miraflores
mapaLima.agregarConexion("Miraflores", "San Isidro");
mapaLima.agregarConexion("Miraflores", "Barranco");

// Conexiones de Barranco
mapaLima.agregarConexion("Barranco", "Chorrillos");

// Mostrar el grafo en consola
mapaLima.mostrarRed();

// Ejemplo de validación cuando un distrito no existe
console.log("\n--- Validación de distrito ---");
console.log(mapaLima.obtenerConexiones("Callao"));