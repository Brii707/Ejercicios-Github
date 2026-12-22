/*
  1. Dado el siguiente carrito de la compra, calcular el precio total y mostrarlo por pantalla con console.log
*/
const shoppingCart = [
	{ product: 'Red wine', price: 20, quantity: 1},
  { product: 'water', price: 1, quantity: 2 },
  { product: 'Pizza carbonara', price: 10, quantity: 3 },
  { product: 'Tiramisú', price: 5.99, quantity: 2 }
]

let accumulator = 0;
shoppingCart.forEach(function (item) {
    accumulator = (item.price * item.quantity) + accumulator;
    console.log(accumulator);
})

/*
  2. Crea un array que contenga un listado de tareas. Las tareas tienen un texto y pueden estar completadas o pendientes. A continuación filtra el array para mostrar todas las tareas que están completadas y luego todas las tareas que están pendientes.
*/

const tasks = [
  { text: 'Hacer ejercicio', completed: true },
  { text: 'Practicar anatomía', completed: false },
  { text: 'Estudiar Javascript', completed: true },
];

const completedTasks = tasks.filter(function (task) {
  return task.completed;
});

const pendingTasks = tasks.filter(function (task) {
  return !task.completed;
});

console.log('Completadas:', completedTasks);
console.log('Pendientes:', pendingTasks);


/*
 3. Dado el listado de frutas que ponemos a continuación, recórrelo y crea otro array de igual longitud donde en cada elemento, aparezca el nombre de la fruta y si crece o no en un árbol.
   - Las que crecen en los árboles son las manzanas, las peras, las granadas y los plátanos.
*/

const fruits = ['manzana', 'pera', 'granada', 'plátano', 'uva', 'melón', 'sandía'];

const fourFruits = ['manzana', 'pera', 'granada', 'plátano'];

const infoFruits = fruits.map(function (fruit) {
  if (fourFruits.includes(fruit)) {
    return fruit + ': crece en un árbol';
  } else {
    return fruit + ': no crece en un árbol';
  }
});

console.log(infoFruits);

/* 
   4. Dado el carrito de la compra del ejercicio 1, transforma ese array en otro que contenga además los impuestos. Por ejemplo, el primer elemento será:
	  { product: 'Red wine', price: 20, quantity: 1, taxes: 2 }

   Asumiremos que los impuestos son el 10% del precio total del producto.

   PD: La idea es que recorras el array original y lo transformes en otro con esa propiedad.
*/

const shoppingCart = [
	{ product: 'Red wine', price: 20, quantity: 1 },
  { product: 'water', price: 1, quantity: 2 },
  { product: 'Pizza carbonara', price: 10, quantity: 3 },
  { product: 'Tiramisú', price: 5.99, quantity: 2 }
]

const cartWithTaxes = shoppingCart.map(function (item) {
  const total = item.price * item.quantity;
  const taxes = total * 0.10;

  return {
    product: item.product,
    price: item.price,
    quantity: item.quantity,
    taxes: taxes,
  };
});

console.log(cartWithTaxes);

/*
   5. Dado el carrito de la compra del ejercicio 1, implementa una función que permita eliminar una unidad de producto del carrito de la compra basándose 
   en el nombre del producto. Por ejemplo, si la función se invoca con "Red wine", el array debe eliminar ese elemento de la lista porque solo hay 1, pero si se invoca con
   "Tiramisú", simplemente se restará uno a la propiedad quantity de ese elemento.
*/

const shoppingCart = [
	{ product: 'Red wine', price: 20, quantity: 1},
  { product: 'water', price: 1, quantity: 2 },
  { product: 'Pizza carbonara', price: 10, quantity: 3 },
  { product: 'Tiramisú', price: 5.99, quantity: 2 }
]

function deleteElement(cart, productName) {
  const index = cart.findIndex(function (item) {
    return item.product === productName;
  });