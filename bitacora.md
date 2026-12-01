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