const cat = { name: 'Rutofisio', age: 3 }; 
const sameCat = cat; 
const copiedCat = { ...cat }; sameCat.age = 4; copiedCat.name = 'Michifú';

console.log(cat.age); //aquí saldría 4, ya que aunque antes puso 3, luego lo cambia ya que cat es igual a samecat
console.log(cat.name); //Aquí saldría 'Rutofisio' porque se cambió en la copia no en el original
console.log(copiedCat.age); // Como la copia se hizo cuando tenía 3, el cambio posterior no le afecta
console.log(cat === sameCat); //Saldrá 'true' porque sameCat = cat
console.log(cat === copiedCat); // Aquí me equivoqué y pensé que salía 'true', pero saldrá 'false' poeque son dos objetos 
console.log(cat === { name: 'Rutofisio', age: 4 }); // saldrá que es 'false' porque las llaves crean un objeto nuevo, tiene los mismos datos, pero no es el mismo
console.log(cat.owner); // aquí saldra 'undefined' porque no hay ninguna propiedad que se llame cat.owner