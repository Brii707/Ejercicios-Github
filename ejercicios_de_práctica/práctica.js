const shopName = "Bri's coffee"
let cartItems = 0;

cartItems = cartItems + 1;
cartItems = cartItems + 1;


console.log(shopName);
console.log(cartItems);



let first = 'rojo';
let second = 'azul';

const temp = first;
first = second;
second = temp;

console.log(first,second);


const Name = 'Ana';
const age = 30;

const greetings = `Hola me llamo ${Name} y tengo ${age}`;

console.log(greetings);



const productName = 'Camiseta';
const price = 50; 
const inStock = true; 

const isBuyable = inStock === true && price < 50;
const label = `${productName}: ${price}€`;

console.log(isBuyable);
console.log(label);

const username = 'bri';
const age = 20;
const admin = true;
const parentPermission = true;

const isUsernameValid = username.length >= 3;
const isAdmin = admin === true;
const canRegister = parentPermission === true || age > 18;

console.log(isUsernameValid);
console.log(isAdmin);
console.log(canRegister);