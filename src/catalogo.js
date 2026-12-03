const generarCatalogo = require("./generador.js");
const {
    buscarPorTitulo,
    buscarPorAutor,
    buscarPorPalabra,
    buscarPorIsbn,
    primeraPosicionIsbn
} = require("./busqueda.js");


const catalogo = generarCatalogo(10000, 3);
const catalogoOrdenado = [...catalogo].sort(
    (a, b) => a.isbn.localeCompare(b.isbn)
);

console.log("Libro Abierto");
console.log("Cantidad de libros:", catalogo.length);

const titulo = catalogo[0].titulo;
const autor = catalogo[0].autor;
const palabra = "bosque";
const isbn = catalogo[0].isbn;
const resultadoTitulo = buscarPorTitulo(catalogo, titulo);
const resultadoAutor = buscarPorAutor(catalogo, autor);
const resultadoPalabra = buscarPorPalabra(catalogo, palabra);
const resultadoIsbn = buscarPorIsbn(catalogoOrdenado, isbn);

console.table([
    {
        consulta: "Titulo: " + titulo,
        algoritmo: "Lineal",
        resultado: resultadoTitulo.libro ? resultadoTitulo.libro.titulo : "No encontrado",
        comparaciones: resultadoTitulo.comparaciones
    },
    {
        consulta: "Autor: " + autor,
        algoritmo: "Lineal",
        resultado: resultadoAutor.libros.length + " libros",
        comparaciones: resultadoAutor.comparaciones
    },
    {
        consulta: "Palabra: " + palabra,
        algoritmo: "Lineal",
        resultado: resultadoPalabra.libros.length + " libros",
        comparaciones: resultadoPalabra.comparaciones
    },
    {
        consulta: "ISBN: " + isbn,
        algoritmo: "Binaria",
        resultado: resultadoIsbn.libro ? resultadoIsbn.libro.titulo : "No encontrado",
        comparaciones: resultadoIsbn.comparaciones
    }
]);

const primeraPosicion = primeraPosicionIsbn(catalogoOrdenado, isbn);
let cantidadCopias = 0;
if (primeraPosicion !== -1) {
    for (let i = primeraPosicion; i < catalogoOrdenado.length; i++) {
        if (catalogoOrdenado[i].isbn !== isbn) {
            break;
        }
        cantidadCopias++;
    }
}

console.log("\nCopias de un ISBN:");
console.log("ISBN:", isbn);
console.log("Primera posicion:", primeraPosicion);
console.log("Cantidad de copias:", cantidadCopias);
console.log("\nPrimera posicion de un ISBN inexistente:");
console.log(primeraPosicionIsbn(catalogoOrdenado, "9999999999999"));