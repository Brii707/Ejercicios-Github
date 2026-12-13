/** Crea un objeto ar con estas propiedades: marca 
'Seat' , modelo 
'Ibiza' , año 2019, color
'rojo' , 45000 kilómetros y que no es eléctrico. Usa los nombres de propiedad que aparecen en
la salida esperada.
2. Muestra Seat Ibiza (2019) · 45000 km usando las propiedades del objeto.
3. Godofredo hace un último viaje de 320 km: actualiza los kilómetros sin escribir el resultado a
mano.
4. Añade la propiedad owner con valor 
'Godofredo' .
5. Muestra car.price y explica en un comentario por qué sale ese valor.
6. Muestra el objeto final.**/


const car = {
  brand: 'Seat',
  model: 'Ibiza',
  year: 2019,
  color: 'rojo',
  km: 45000,
  isElectric: false,
};

console.log(`${car.brand} ${car.model} (${car.year}) · ${car.km} km`);

car.km += 320;

car.owner = 'Godofredo';

console.log(car.price);

console.log(car);
