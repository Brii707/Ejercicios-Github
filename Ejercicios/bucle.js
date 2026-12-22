/**
 * Escribe una función que dado un número, escriba su tabla de multiplicar en consola
 * Por ejemplo si le digo 1 debe escribir:
 *  1 x 1 = 1
 *  1 x 2 = 2
 *  .........
 */

for (let i = 1; i <= 3; i++) {
  console.log(i);
}

/**
 * Haz una función que dado un número, escriba todos los números pares desde el 0 al número introducido.
 * Por ejemplo si introduzco 6, mostrará:
 *  0
 *  2
 *  4
 *  6
 */

function showEvenNumbers(number) {
  for (let i = 0; i <= number; i++) {
    if (i % 2 === 0) {
      console.log(i);
    }
  }
}

showEvenNumbers(22);

/**
 * Cambia la función anterior para no usar condicionales
 */
function showEvenNumbers(number) {    
  for (let i = 0; i <= number; i += 2) {
    console.log(i);
  }                                     
}      
showEvenNumbers(22);


/** Haz una función que, dado un número, escriba una cuenta atrás de ese número en pantalla.
 * Por ejemplo, si introduzco 3, escribirá:
 * 3
 * 2
 * 1
 * 0
 */

function backwardNumbers(number) {
    for (let i = number; i >= 0; i -= 1 ) {
        console.log(i)
    }
}

backwardNumbers(5);

/**Aquí me pasó algo super gracioso, al principio lo había hecho mal, y no puse correctamente hasta cuándo debía parar, y fue restando hasta el infinito y más allá. Tuve que forzar la detención desde administrador de tareas porque ni parándolo ni cerrándolo aquí se detenía jaja. Por un momento pensé que me quedaba sin ordenador. */


/**
 * Escribe una función que acepte una letra y un número, y el programa mostrará una cadena formada por la letra repetida el número que haya introducido.
 */

/**Apunte para mi, que se me olvida: for ( por dónde empiezo ; hasta cuándo sigo ; cómo cuento ) {
  // lo que hago en cada salto
} */

function repetir(letra, numero) {
  let papel = '';

  for (let i = 0; i < numero; i++) {
    papel = papel + letra;
  }

  return papel;
}

console.log(repetir('b', 7)); 

/**
 * Escribe una función que dado un número, te devuelva una lista de nombres de película que te encantaría ver.
 * Los nombres de película se formarán aleatoriamente con dos arrays:
 * ['La venganza', 'El retorno', 'La comunidad', 'El reino', 'La abuela', 'Godofredo', 'Robustia', 'Pitifasio']
 * ['de los ornitorrincos salvajes', 'de los cangrejos de rio', 'de los murcianos', 'de los paparajotes', 'con cucharón']
 */

 const firstTitle = ['La venganza','El retorno', 'La comunidad','El reino','La abuela','Godofredo','Robustia','Pitifasio'];
 const finalTitle= ['de los ornitorrincos salvajes','de los cangrejos de rio','de los murcianos','de los paparajotes','con cucharón'];


function randomTitle(numero) {
  let peliculas = [];

  for (let i = 0; i < numero; i++) {
    peliculas.push(firstTitle[i] + ' ' + finalTitle[i]);
  }

  return peliculas;
}

console.log(randomTitle(3));