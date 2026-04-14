// Crear un array
let frutas = ["manzana", "banana", "mango"];

console.log("Array inicial:", frutas);


// 1. push() -> agrega un elemento al final
frutas.push("pera");
console.log("Después de push:", frutas);


// 2. pop() -> elimina el último elemento
frutas.pop();
console.log("Después de pop:", frutas);


// 3. shift() -> elimina el primer elemento
frutas.shift();
console.log("Después de shift:", frutas);


// 4. unshift() -> agrega un elemento al inicio
frutas.unshift("fresa");
console.log("Después de unshift:", frutas);


// 5. length -> muestra cuántos elementos hay
console.log("Cantidad de frutas:", frutas.length);


// 6. includes() -> verifica si existe un elemento
console.log("¿Existe banana?:", frutas.includes("banana"));


// 7. indexOf() -> muestra la posición de un elemento
console.log("Posición de mango:", frutas.indexOf("mango"));