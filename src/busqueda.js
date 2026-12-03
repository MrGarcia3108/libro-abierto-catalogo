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
    let comparaciones = 0;
    for (let i = 0; i < libros.length; i++) {
        comparaciones++;
        if (libros[i].autor.trim().toLowerCase() === autorBuscado) {
            resultados.push(libros[i]);
        }
    }
    return { libros: resultados, comparaciones };
}

function buscarPorPalabra(libros, palabra) {
    const palabraBuscada = palabra.trim().toLowerCase();
    const resultados = [];
    let comparaciones = 0;
    for (let i = 0; i < libros.length; i++) {
        comparaciones++;
        if (libros[i].titulo.toLowerCase().includes(palabraBuscada)) {
            resultados.push(libros[i]);
        }
    }
    return { libros: resultados, comparaciones };
}

function buscarPorIsbn(librosOrdenados, isbn) {
    let inicio = 0;
    let fin = librosOrdenados.length - 1;
    let comparaciones = 0;

    while (inicio <= fin) {
        const medio = Math.floor((inicio + fin) / 2);
        const comparacion = librosOrdenados[medio].isbn.localeCompare(isbn);
        comparaciones++;
        if (comparacion === 0) {
            return { libro: librosOrdenados[medio], comparaciones };
        }
        if (comparacion < 0) {
            inicio = medio + 1;
        }
        else {
            fin = medio - 1;
        }
    }
    return { libro: null, comparaciones };
}

function buscarPorIsbnRecursivo(librosOrdenados, isbn, inicio = 0, fin = librosOrdenados.length - 1) {
    if (inicio > fin) {
        return null;
    }
    const medio = Math.floor((inicio + fin) / 2);
    const comparacion = librosOrdenados[medio].isbn.localeCompare(isbn);
    if (comparacion === 0) {
        return librosOrdenados[medio];
    }
    if (comparacion < 0) {
        return buscarPorIsbnRecursivo(librosOrdenados, isbn, medio + 1, fin);
    }
    return buscarPorIsbnRecursivo(librosOrdenados, isbn, inicio, medio - 1);
}

function primeraPosicionIsbn(librosOrdenados, isbn) {
    let inicio = 0;
    let fin = librosOrdenados.length - 1;
    let posicion = -1;
    while (inicio <= fin) {
        const medio = Math.floor((inicio + fin) / 2);
        const comparacion = librosOrdenados[medio].isbn.localeCompare(isbn);
        if (comparacion === 0) {
            posicion = medio;
            fin = medio - 1;
        }
        else if (comparacion < 0) {
            inicio = medio + 1;
        }
        else {
            fin = medio - 1;
        }
    }
    return posicion;
}

module.exports = {
    buscarPorTitulo,
    buscarPorAutor,
    buscarPorPalabra,
    buscarPorIsbn,
    buscarPorIsbnRecursivo,
    primeraPosicionIsbn
};

if (require.main === module) {
    const muestra = require("./muestra.js");
    const generarCatalogo = require("./generador.js");
    console.log("Busqueda por titulo:");
    console.log(buscarPorTitulo(muestra, "  DELIRIO  "));
    console.log("\nBusqueda por autor:");
    console.table(buscarPorAutor(muestra, "Gabriel García Márquez").libros);
    console.log("\nBusqueda por palabra:");
    console.table(buscarPorPalabra(muestra, "de").libros);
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

    const muestraOrdenada = [...muestra].sort((a, b) => a.isbn.localeCompare(b.isbn));
    console.log("\nMuestra ordenada por ISBN:");
    console.table(muestraOrdenada);
    console.log("\nVerificacion de busqueda binaria:");
    for (const libro of muestraOrdenada) {
        const iterativa = buscarPorIsbn(muestraOrdenada, libro.isbn);
        const recursiva = buscarPorIsbnRecursivo(muestraOrdenada, libro.isbn);
        console.log(libro.isbn, iterativa.libro === libro && recursiva === libro ? "OK" : "ERROR");
    }
    const isbnInexistente = "9999999999999";
    console.log("\nISBN inexistente:");
    console.log("Iterativa:", buscarPorIsbn(muestraOrdenada, isbnInexistente));
    console.log("Recursiva:", buscarPorIsbnRecursivo(muestraOrdenada, isbnInexistente));
    console.log("\nComparacion lineal vs binaria:");
    const comparacionesIsbn = [];
    for (const n of [1000, 10000, 1000000]) {
        const catalogo = generarCatalogo(n);
        const ordenado = [...catalogo].sort((a, b) => a.isbn.localeCompare(b.isbn));
        const isbn = ordenado[n - 1].isbn;
        let lineal = 0;
        for (let i = 0; i < ordenado.length; i++) {
            lineal++;
            if (ordenado[i].isbn === isbn) {
                break;
            }
        }
        const binaria = buscarPorIsbn(ordenado, isbn);
        comparacionesIsbn.push({
            cantidad: n,
            lineal,
            binaria: binaria.comparaciones,
            maximoTeorico: Math.floor(Math.log2(n)) + 1
        });
    }
    console.table(comparacionesIsbn);
    console.log("\nBusqueda binaria sin ordenar:");
    console.log(buscarPorIsbn(muestra, "9789588886121"));
    console.log("\nBusqueda binaria con datos ordenados:");
    console.log(buscarPorIsbn(muestraOrdenada, "9789588886121"));
}