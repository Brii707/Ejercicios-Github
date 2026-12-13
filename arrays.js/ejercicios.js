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
  2. Crea un array que contenga un listado de tareas. Las tareas tienen un texto y pueden estar completadas o pendientes. A continuación filtra el array para mostrar todas las 
  tareas que están completadas y luego todas las tareas que están pendientes.
*/

const tasks = [
  { text: 'Comprar chocolate', completed: true },
  { text: 'Practicar anatomía', completed: false },
  { text: 'Estudiar Javascript', completed: false },
];

taskList.forEach(function(tasks){
  if (tasks.completed) {}
  console.log
})