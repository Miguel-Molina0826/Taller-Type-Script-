// constante: precio por hora
const PRECIO_POR_HORA = 5000;
const DESCUENTO_PORCENTAJE = 0.30;
const HORAS_MINIMAS_DESCUENTO = 12;

// Función para calcular el costo sin descuento
function calcularCostoSinDescuento(horas) {
    return horas * PRECIO_POR_HORA;
}

// Función para calcular el descuento
function calcularDescuento(costoSinDescuento, horas) {
    if (horas >= HORAS_MINIMAS_DESCUENTO) {
        return costoSinDescuento * DESCUENTO_PORCENTAJE;
    }
    return 0;
}

// Función para calcular el precio final
function calcularPrecioFinal(costoSinDescuento, descuento) {
    return costoSinDescuento - descuento;
}

// Función para mostrar el resumen de un cliente
function mostrarResumen(cliente, costoSinDescuento, descuento, precioFinal) {
    console.log("=== CLIENTE " + (cliente.index + 1) + " ===");
    console.log("Nombre: " + cliente.nombre);
    console.log("Horas alquiladas: " + cliente.horas);
    console.log("Costo total sin descuento: $" + costoSinDescuento);
    
    if (descuento > 0) {
        console.log("Descuento (30%): -$" + descuento);
    } else {
        console.log("Descuento: Sin descuento");
    }
    
    console.log("Total a pagar: $" + precioFinal);
    console.log("\n");
}

// Función para procesar un cliente
function procesarCliente(cliente, index) {
    cliente.index = index; // Agregar índice para mostrar
    const costoSinDescuento = calcularCostoSinDescuento(cliente.horas);
    const descuento = calcularDescuento(costoSinDescuento, cliente.horas);
    const precioFinal = calcularPrecioFinal(costoSinDescuento, descuento);
    mostrarResumen(cliente, costoSinDescuento, descuento, precioFinal);
}

// ingrese cuantos usuarios añadira hoy 
const cuantosClientesHoy = 5;
console.log("Clientes a procesar hoy: " + cuantosClientesHoy);
console.log("\n");

// Datos de ejemplo de clientes (nombre, horas)
const clientes = [
    { nombre: "Juan", horas: 5 },
    { nombre: "Maria", horas: 15 },
    { nombre: "Carlos", horas: 12 },
    { nombre: "Ana", horas: 8 },
    { nombre: "Pedro", horas: 20 }
];

// Procesar cada cliente
for (let i = 0; i < clientes.length; i++) {
    procesarCliente(clientes[i], i);
}
