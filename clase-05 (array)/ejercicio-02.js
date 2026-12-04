const guests = ['Godofredo', 'Rutofisio', 'Rodofasio', 'Gumersinda'];
//1
console.log(`Hay ${guests.length} invitados`)
//2
console.log(guests[guests.length -2])
//3

//4
if(guests.includes('Xindasvinto') === -1) {
    guests.push('Xindasvinto')
}
//5
if(guests.includes('Rudofisio') === -1) {
    guests.push('Rudofisio')
//6
guests.splice(2,1)
//7















/**Muestra Hay 4 invitados usando length.
Muestra el penúltimo invitado usando length.
Intercambia el primer invitado y el último.
Añade 'Xindasvinto' al final solo si no está ya en la lista.
Repite el paso anterior con 'Rutofisio' y comprueba que no se duplica.
Quita a 'Rodofasio' buscando antes su posición.
Cuela a 'Ruperta' en la segunda posición con splice.
Muestra La lista está llena si hay 5 invitados o más, y Queda sitio si no.
Muestra en mayúsculas el nombre del primer invitado.
Haz una copia, quítale los dos primeros invitados y muestra la original y la copia.