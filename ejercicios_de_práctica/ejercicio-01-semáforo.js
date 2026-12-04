const minutesToTrain = 10;
const hasTicket = true;

if (!hasTicket) {
    console.log("Compra un billete")
} else if (hasTicket && minutesToTrain <=1 ) {
    console.log("Corre, que se va")
} else if (hasTicket && minutesToTrain <= 5 ) {
    console.log("Date un poco de prisa")
} else {
    console.log("Tranquilo, hay tiempo")
}

//corrección

const minutesToTrain = 10
const hasTicket = true

if (!hasTicket) {
  console.log("Compra un billete")
} else if (minutesToTrain <= 1) {
  console.log("Corre, que se va")
} else if (minutesToTrain <= 5) {
  console.log("Date prisa un poco")
} else {
  console.log("Tranquilo, hay tiempo")
}

const userName = "Ana";
const age = 30;

console.log (`Hola, me llamo ${userName} y tengo ${age}`)