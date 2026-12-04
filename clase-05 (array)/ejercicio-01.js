const fruits = ['Manzana', 'Pera', 'Sandía', 'Kiwi'];
//1 
console.log(fruits.length);
//2
console.log(fruits[0]);
// 3
const lastPosition = fruits.length -1;
console.log(fruits[lastPosition]);
// 4
fruits[1] = 'Melón';
// 5
fruits.push('Plátano')
// 6 
fruits.unshift('Fresa');
console.log(fruits)
// 7
console.log(fruits.includes('Kiwi'));
// 8
const watermelonIndex = fruits.indexOf('Sandía');
console.log(watermelonIndex)
// 9
fruits.splice(watermelonIndex, 1)
// 10
const fruitsCopy = [...fruits];
fruitsCopy.push('Uva');
console.log(fruits)
console.log(fruitsCopy)





/**1. Muestra cuántas frutas hay.
Muestra la primera fruta.
3. Muestra la última fruta usando `length`.
4. Cambia `'Pera'` por `'Melón'`.
5. Añade `'Plátano'` al final.
6. Añade `'Fresa'` al principio.
7. Comprueba si el array incluye `'Kiwi'`.
8. Muestra en qué posición está `'Sandía'`.
9. Elimina `'Sandía'` con `splice`.
10. Haz una copia del array, añade `'Uva'` solo a la copia y muestra los dos