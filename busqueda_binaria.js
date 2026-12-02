function buscarOrdenBinaria(ordenesOrdenadas, codigoBuscado) {
    let inicio = 0;
    let fin = ordenesOrdenadas.length - 1;
    let saltos = 0;

    console.log(`Buscando orden de servicio con código #${codigoBuscado}...`);

    while (inicio <= fin) {
        saltos++;
        let mitad = Math.floor((inicio + fin) / 2);
        let ordenActual = ordenesOrdenadas[mitad];

        console.log(`Salto ${saltos}: Evaluando código [${ordenActual.codigo}] (${ordenActual.servicio}) en el índice ${mitad}`);

        if (ordenActual.codigo === codigoBuscado) {
            console.log(`--- Orden encontrada ---`);
            console.log(`Código: ${ordenActual.codigo}`);
            console.log(`Servicio: ${ordenActual.servicio}`);
            console.log(`Costo: $${ordenActual.costo}`);
            console.log(`Índice en el arreglo: ${mitad}`);
            console.log(`Total de saltos: ${saltos}`);
            return { orden: ordenActual, indice: mitad, saltos: saltos };
        } else if (ordenActual.codigo < codigoBuscado) {
            console.log(`El código buscado es mayor. Descartamos la mitad izquierda.`);
            inicio = mitad + 1;
        } else {
            console.log(`El código buscado es menor. Descartamos la mitad derecha.`);
            fin = mitad - 1;
        }
    }

    console.log(`La orden de servicio con código ${codigoBuscado} no existe en el registro (Total de saltos: ${saltos}).`);
    return -1;
}

const ordenesServicio = [
    { codigo: 2010, servicio: "Mantenimiento preventivo", costo: 120 },
    { codigo: 2024, servicio: "Cambio de batería", costo: 180 },
    { codigo: 2039, servicio: "Diagnóstico general", costo: 90 },
    { codigo: 2055, servicio: "Alineación y balanceo", costo: 150 },
    { codigo: 2071, servicio: "Revisión de frenos", costo: 210 },
    { codigo: 2088, servicio: "Limpieza de inyectores", costo: 240 },
    { codigo: 2104, servicio: "Cambio de aceite", costo: 160 }
];

// Prueba 1: Código existente
const respuesta = buscarOrdenBinaria(ordenesServicio, 2088);

if (respuesta === -1) {
    console.log(`Resultado final: No existe una orden con ese código.`);
} else {
    console.log(`Resultado final: Orden #${respuesta.orden.codigo} (${respuesta.orden.servicio}) ubicada en la posición ${respuesta.indice}.`);
}

console.log("\n----------------------------------------\n");

// Prueba 2: Código inexistente
buscarOrdenBinaria(ordenesServicio, 2050);