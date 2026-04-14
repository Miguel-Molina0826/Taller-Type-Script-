// 1. Saludar
function saludar(nombre){
    console.log("Hola " + nombre);
}
saludar("Miguel");


// 2. Sumar dos números
function sumar(a, b){
    let resultado = a + b;
    console.log("La suma es: " + resultado);
}
sumar(5, 3);


// 3. Restar dos números
function restar(a, b){
    let resultado = a - b;
    console.log("La resta es: " + resultado);
}
restar(10, 4);


// 4. Multiplicar
function multiplicar(a, b){
    let resultado = a * b;
    console.log("La multiplicación es: " + resultado);
}
multiplicar(6, 3);


// 5. Calcular edad
function calcularEdad(anioNacimiento){
    let edad = 2026 - anioNacimiento;
    console.log("Tu edad es: " + edad);
}
calcularEdad(2008);


// 6. Ver si es mayor de edad
function mayorEdad(edad){
    if(edad >= 18){
        console.log("Es mayor de edad");
    } else {
        console.log("Es menor de edad");
    }
}
mayorEdad(17);


// 7. Calcular promedio de notas
function promedio(n1, n2, n3){
    let resultado = (n1 + n2 + n3) / 3;
    console.log("El promedio es: " + resultado);
}
promedio(4.0, 3.5, 4.5);


// 8. Calcular cambio de una compra
function calcularCambio(pago, precio){
    let cambio = pago - precio;
    console.log("Tu cambio es: " + cambio);
}
calcularCambio(10000, 6500);


// 9. Ver si hace calor
function clima(temperatura){
    if(temperatura > 30){
        console.log("Hace mucho calor");
    } else {
        console.log("La temperatura es normal");
    }
}
clima(32);


// 10. Precio con descuento
function descuento(precio){
    let total = precio - (precio * 0.10);
    console.log("Precio final con descuento: " + total);
}
descuento(20000);