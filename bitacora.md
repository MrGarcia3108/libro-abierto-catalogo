# Bitacora

## MiniReto 1: Estanteria digital

### ISBN

El ISBN es un String porque es un identificador y no un valor. Al almacenarlo como texto se conservan sus 13 caracteres.

### Verificacion

Se generaron 10000 libros utilizando identificadores.
Mediante map se extrajeron los ISBN del catalogo y se almacenaron en Set.
Para comprobar la unicidad se compara la cantidad de libros del arreglo con la cantidad de elementos del Set. Si ambas cantidades son iguales, no existen ISBN repetidos.

### Consultas

| Consulta | Resultado | Justificacion |
|---|---|---|
| Por titulo | Uno o varios libros | Diferentes libros pueden tener el mismo titulo. |
| Por autor | Uno o varios libros | Puede tener diferentes libros. |
| Por ISBN | Un solo libro | Identifica de manera unica cada libro del catalogo. |

## MiniReto 2: Buscar sin orden

### Busqueda

La busqueda por autor siempre recorre el catalogo completo porque un autor puede tener varios libros en diferentes posiciones.

### Comparaciones de busqueda por titulo

| Cantidad de libros | Primero | Ultimo | Medio | Inexistente |
|---:|---:|---:|---:|---:|
| 100 | 1 | 100 | 51 | 100 |
| 1000 | 1 | 1000 | 501 | 1000 |
| 10000 | 1 | 10000 | 5001 | 10000 |

- Mejor caso O(1): el libro se encuentra en la primera posicion y se realiza una sola comparacion.
- Peor caso O(n): el libro se encuentra en la ultima posicion o no existe, por lo que se recorre todo el catalogo.
- Caso promedio O(n): si el objetivo es unico y puede encontrarse en cualquier posicion con la misma probabilidad.

### Traza de busqueda de Delirio

| Iteracion | Indice | Titulo comparado | Coincidencia | Comparaciones |
|---:|---:|---|---|---:|
| 1 | 0 | Cien años de soledad | No | 1 |
| 2 | 1 | La voragine | No | 2 |
| 3 | 2 | El olvido que seremos | No | 3 |
| 4 | 3 | Delirio | Si | 4 |

## MiniReto 3: Buscar en orden

### Traza

ISBN buscado: 9789587047462

| Paso | Inicio | Fin | Medio | ISBN | Accion |
|---:|---:|---:|---:|---|---|
| 1 | 0 | 7 | 3 | 9789584295125 | inicio = 4 |
| 2 | 4 | 7 | 5 | 9789587434477 | fin = 4 |
| 3 | 4 | 4 | 4 | 9789587047462 | Encontrado |

### Traza ISBN inexistente

ISBN buscado: 9999999999999.

| Paso | Inicio | Fin | Medio | ISBN comparado | Accion |
|---:|---:|---:|---:|---|---|
| 1 | 0 | 7 | 3 | 9789584295125 | inicio = 4 |
| 2 | 4 | 7 | 5 | 9789587434477 | inicio = 6 |
| 3 | 6 | 7 | 6 | 9789588886121 | inicio = 7 |
| 4 | 7 | 7 | 7 | 9789588948485 | inicio = 8 |

### Comparacion de busqueda lineal y binaria

| Cantidad de libros | Lineal | Binaria | Maximo teorico binaria |
|---:|---:|---:|---:|
| 1000 | 1000 | 10 | 10 |
| 10000 | 10000 | 14 | 14 |
| 1000000 | 1000000 | 20 | 20 |

### Binaria sin ordenar

ISBN buscado 9789588886121.

| Catalogo | Resultado | Comparaciones |
|---|---|---:|
| Sin ordenar | null | 3 |
| Ordenado | La voragine | 3 |

## MiniReto 4: Libro Abierto v0.1

### Tabla

| Tipo de consulta | Datos ordenados | Algoritmo elegido | Complejidad temporal |
|---|---|---|---|
| Titulo | No | Busqueda lineal | O(n) |
| Autor | No | Busqueda lineal | O(n) |
| Palabra | No | Busqueda lineal | O(n) |
| ISBN | Si | Busqueda binaria | O(log n) |
| Copias de un ISBN | Si | Busqueda binaria y lineal | O(log n + k) |

### Resultados esperados de la prueba

| Concepto | Resultado |
|---|---:|
| Libros originales | 10000 |
| Copias adicionales | 3 |
| Total de libros | 10003 |
| Primera posicion del ISBN repetido | 0 |
| Cantidad de copias incluyendo el original | 4 |
| Posicion de un ISBN inexistente | -1 |