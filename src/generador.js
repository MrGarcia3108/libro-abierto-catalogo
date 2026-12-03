// #region Datos para generar libros
const palabras1 = ["La historia", "El secreto", "La sombra", "El misterio", "El camino"];
const palabras2 = ["del bosque", "del tiempo", "de la ciudad", "del pasado", "del silencio"];
const nombres = ["Carlos", "Laura", "Gabriel", "Ana", "Mario"];
const apellidos = ["García", "Restrepo", "Mendoza", "Rivera", "Franco"];

function generarCatalogo(n, copias = 0) {
    const catalogo = [];

    for (let i = 0; i < n; i++) {
        const isbn = String(i + 1).padStart(13, "0");
        const titulo = palabras1[Math.floor(Math.random() * palabras1.length)] + " " +
            palabras2[Math.floor(Math.random() * palabras2.length)];
        const autor = nombres[Math.floor(Math.random() * nombres.length)] + " " +
            apellidos[Math.floor(Math.random() * apellidos.length)];
        const anio = Math.floor(Math.random() * 127) + 1900;
        const prestamos = Math.floor(Math.random() * 501);

        catalogo.push({ isbn, titulo, autor, anio, prestamos });
    }
    for (let i = 0; i < copias && n > 0; i++) {
        catalogo.push({ ...catalogo[0] });
    }

    return catalogo;
}

module.exports = generarCatalogo;