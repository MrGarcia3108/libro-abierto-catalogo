const generarCatalogo = require("./generador.js");

const catalogo = generarCatalogo(10000);
const isbns = new Set(catalogo.map(libro => libro.isbn));
console.log("Cantidad de libros:", catalogo.length);
console.log("Cantidad de ISBN únicos:", isbns.size);
console.log("Sin ISBN repetidos:", catalogo.length === isbns.size);

console.log("\nPrimeros 5 libros:");
console.table(catalogo.slice(0, 5));

let anioAntiguo = catalogo[0].anio;
let anioReciente = catalogo[0].anio;
let totalPrestamos = 0;
for (const libro of catalogo) {
    if (libro.anio < anioAntiguo) {
        anioAntiguo = libro.anio;
    }
    if (libro.anio > anioReciente) {
        anioReciente = libro.anio;
    }
    totalPrestamos += libro.prestamos;
}

console.log("Año más antiguo:", anioAntiguo);
console.log("Año más reciente:", anioReciente);
console.log("Total de préstamos:", totalPrestamos);