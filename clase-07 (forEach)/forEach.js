const shoppingCart = [
  { name: 'Red wine', price: 20, quantity: 5 },
  { name: 'water', price: 1, quantity: 1 },
  { name: 'Pizza carbonara', price: 10, quantity: 250 },
];

// 1. Calcular el precio total del carrito
let total = 0;

shoppingCart.forEach(function (cartItem) {
  total = total + cartItem.price * cartItem.quantity;
});

console.log(total); // 2601

// 2. Decir el precio de un producto concreto
function tellMeThePrice(cartItemName) {
  shoppingCart.forEach(function (cartItem) {
    if (cartItem.name === cartItemName) {
      console.log('La ' + cartItem.name + ' vale ' + cartItem.price + ' pesetas');
    }
  });
}

tellMeThePrice('Pizza carbonara'); // La Pizza carbonara vale 10 pesetas

function includeSubTotalInEachItem() {
  const newCart = [];

  shoppingCart.forEach(function (cartItem) {
    const itemWithTotal = {
      name: cartItem.name,
      price: cartItem.price,
      quantity: cartItem.quantity,
      total: cartItem.price * cartItem.quantity,
    };

    newCart.push(itemWithTotal);
  });

  return newCart;
}

console.log(includeSubTotalInEachItem());


function getItemsPricedBelow10() {
  const filteredItems = [];

  shoppingCart.forEach(function (cartItem) {
    if (cartItem.price < 10) {
      filteredItems.push(cartItem);
    }
  });

  return filteredItems;
}

console.log(getItemsPricedBelow10());