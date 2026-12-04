/**
Muestra el nombre del cliente, el número de productos y el segundo producto.
Cambia el estado a 'Enviado'.
Añade la propiedad deliveryMinutes con valor 30.
Añade 'Helado' a los productos y suma 3,5 € al total.
Muestra el objeto final.**/

const order = {
  id: 'A-1023',
  customer: { name: 'Gutufacio', address: 'Calle Falsa 123' },
  items: ['Pizza barbacoa', 'Refresco'],
  status: 'Preparando',
  total: 18.5,
}

console.log(order.customer.name);
console.log(order.items.length);
console.log(order.items[1]);

order.status = 'Enviado';

order.deliveryMinutes = 30;

order.items.push('Helado');
order.total = order.total + 3.5;

console.log(order);