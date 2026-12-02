function buscarPorTitulo(libros, titulo) {
    const tituloBuscado = titulo.trim().toLowerCase();
    let comparaciones = 0;
    for (let i = 0; i < libros.length; i++) {
        comparaciones++;
        if (libros[i].titulo.trim().toLowerCase() === tituloBuscado) {
            return { libro: libros[i], comparaciones };
        }
    }
    return { libro: null, comparaciones };
}

function buscarPorAutor(libros, autor) {
    const autorBuscado = autor.trim().toLowerCase();
    const resultados = [];

    for (let i = 0; i < libros.length; i++) {
        if (libros[i].autor.trim().toLowerCase() === autorBuscado) {
            resultados.push(libros[i]);
        }
    }
    return resultados;
}
function buscarPorPalabra(libros, palabra) {
    const palabraBuscada = palabra.trim().toLowerCase();
    const resultados = [];

    for (let i = 0; i < libros.length; i++) {
        if (libros[i].titulo.toLowerCase().includes(palabraBuscada)) {
            resultados.push(libros[i]);
        }
    }

    return resultados;
}

module.exports = { buscarPorTitulo, buscarPorAutor, buscarPorPalabra };

if (require.main === module) {
    const muestra = require("./muestra.js");
    const generarCatalogo = require("./generador.js");

    console.log("Busqueda por titulo:");
    console.log(buscarPorTitulo(muestra, "  DELIRIO  "));
    console.log("\nBusqueda por autor:");
    console.table(buscarPorAutor(muestra, "Gabriel García Márquez"));
    console.log("\nBusqueda por palabra:");
    console.table(buscarPorPalabra(muestra, "de"));
    console.log("\nComparaciones de busqueda por titulo:");

    const resultados = [];

    for (const n of [100, 1000, 10000]) {
        const catalogo = generarCatalogo(n);
        const medio = Math.floor(n / 2);
        catalogo[0].titulo = "Libro primero";
        catalogo[medio].titulo = "Libro del medio";
        catalogo[n - 1].titulo = "Libro ultimo";
        resultados.push({
            cantidad: n,
            primero: buscarPorTitulo(catalogo, "Libro primero").comparaciones,
            ultimo: buscarPorTitulo(catalogo, "Libro ultimo").comparaciones,
            medio: buscarPorTitulo(catalogo, "Libro del medio").comparaciones,
            inexistente: buscarPorTitulo(catalogo, "Libro inexistente").comparaciones
        });
    }
    console.table(resultados);
}