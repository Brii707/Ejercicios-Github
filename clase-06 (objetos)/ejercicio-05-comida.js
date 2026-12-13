const order = { 
    id: 'A-1023', 
    customer: { name: 'Gutufacio', address: 'Calle Falsa 123' }, 
    items: ['Pizza barbacoa', 'Refresco'], status: 'Preparando', 
    total: 18.5, };

console.log(order.customer.name);   
console.log(order.items.length);    
console.log(order.items[1]);       

order.status = 'Enviado';

order.deliveryMinutes = 30;

order.items.push('Helado');
order.total += 3.5;               

order.customer.address = 'Avenida Ruperta 7';

console.log(order);