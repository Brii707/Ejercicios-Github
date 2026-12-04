/**1. Crea un array tasks con estas tres tareas, cada una como un objeto: 
(completada), 
'Comprar pan'
'Llamar a Ruperta' (pendiente) y 
'Pasear al perro' (pendiente).
2. Muestra el texto de la primera tarea.
3. Muestra si la última tarea está completada. Usa 
length , no el número 2.
4. Marca 
'Llamar a Ruperta' como completada.
5. Añade al final la tarea 
'Regar las plantas' , pendiente.
6. Muestra 
Tienes 4 tareas usando 
length y, después, el array completo */


const tasks = [
  { text: 'Comprar pan', completed: true },
  { text: 'Llamar a Ruperta', completed: false },
  { text: 'Pasear al perro', completed: false },
];

console.log(tasks[0].text);

console.log(tasks[tasks.length - 1].completed);

tasks[1].completed = true;

tasks.push({ text: 'Regar las plantas', completed: false });

console.log(`Tienes ${tasks.length} tareas`);
console.log(tasks);