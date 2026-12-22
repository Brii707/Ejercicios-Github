const defaultCart = [
    { name: 'Funda de móvil', price: 12.5, quantity: 1, isPrime: true },
    { name: 'Cargador USB-C', price: 9.75, quantity: 2, isPrime: true },
    { name: 'Taza con tu meme favorito', price: 8.25, quantity: 1, isPrime: false },
];
const smallCart = [
    { name: 'Pilas AAA', price: 4.5, quantity: 2, isPrime: true },
    { name: 'Pegatinas de gatos', price: 3.25, quantity: 1, isPrime: false },
];
const primeCart = [
    { name: 'Auriculares', price: 19.75, quantity: 1, isPrime: true },
];

function getCartTotal(cart) {
    let total = 0;
    cart.forEach(function (elementCart) {
        total = elementCart.price * elementCart.quantity + total;
    });
    return total;
}

console.log(getCartTotal(defaultCart));
console.log(getCartTotal(smallCart));

function countUnits(cart) {
    let total = 0;
    cart.forEach(function (elementCart) {
        total = elementCart.quantity + total;
    });
    return total;
}

console.log(countUnits(defaultCart));

function hasFreeShipping(cart) {
    let freeShipping = true;
    let total = 0;
    cart.forEach(function (elementCart) {
        total = elementCart.price * elementCart.quantity + total;
        if (!elementCart.isPrime) {
            freeShipping = false;
        }
    });
    /* Otra opción: 
    if (!freeShipping && total >= 35) {
        return true; 
    }*/
    return freeShipping || total >= 35;
}

console.log(hasFreeShipping(defaultCart));
console.log(hasFreeShipping(smallCart));
console.log(hasFreeShipping(primeCart));

function getCartSummary(cart) {
    let total = 0;
    let quantity = 0;
    cart.forEach(function (elementCart) {
        total = elementCart.price * elementCart.quantity + total;
        quantity = elementCart.quantity + quantity;
    });
    return `Subtotal (${quantity} productos): ${total} €'`;
}

console.log(getCartSummary(defaultCart));

/*
const defaultCart = [
    { name: 'Funda de móvil', price: 12.5, quantity: 1, isPrime: true },
    { name: 'Cargador USB-C', price: 9.75, quantity: 2, isPrime: true },
    { name: 'Taza con tu meme favorito', price: 8.25, quantity: 1, isPrime: false },
];
*/
for (let i = 0; i < defaultCart.length; i++) {
    console.log(defaultCart[i].isPrime);
}

defaultCart.forEach(function (cart) {
    console.log(cart.isPrime);
});

for (cart of defaultCart) {
    console.log(cart.isPrime);
}