/*
  Crear una función que me diga si un número está entre 0 y 10  
   => utilizar un return;
*/

function isBetween0and10(number) {
  return number >= 0 && number <= 10;
}

console.log(isBetween0and10(5));  

/*
  Crea una función que me diga si un parámetro es de tipo cadena de texto o número.
*/


function isStringOrNumber(value){
    if(typeof value === 'string'){
        return 'Es una cadena de texto';
    } else if (typeof value === 'number' ){
        return 'Es un número';
    } else {
        return 'Ninguna de las dos';
    }
}

console.log(isStringOrNumber(true));

/*
  Crea una función que me diga si una cadena de texto tiene el valor 'pending'. Debe ser case insensitive, es decir,
  me dirá "true" en todas las variantes mayúsculas/minúsculas de este texto: 'Pending', 'PEnding', 'PeNdIng', etc.
*/

function isPendingCorrect(text){
    const lowerText = (text.toLowerCase);
    return lowerText === (text.toLowerCase);
}
console.log(isPendingCorrect('PendIng'));

/*
  Crea una función que simule una compra con tarjeta de crédito. Tendrá tres parámetros: 
    - El precio del producto
    - El dinero gastado este mes
    - El límite mensual
  Si me queda dinero suficiente para comprar el producto, la función debe devolver el dinero gastado este
  mes incluyendo el precio del producto. Si no puedo comprar el producto pq el dinero no me da, debe escribir 
  en pantalla un mensaje diciendo que no se puede comprar por llegar al límite mensual.
*/



function buyWithCard(price, spent, limit) {
    if ( price + spent <= limit ) {
        return spent + price;
    } else {
        console.log(`No se puede  comprar, has llegado al límite mensual`);
    }
}

console.log(buyWithCard(9, 6, 10));


/*
  Crea una función que indique si un número es par o impar.
*/

function isEvenOrOdd(number) {
    if ( number % 2 === 0) {
        return "Es un número par";
    } else {
        return "Es un número impar";
    }
}

console.log(isEvenOrOdd(0));


/*
  Crea una función que indique el mayor de dos números
*/

function getTheHighest(num1, num2) {
    if ( num1 > num2 ) {
        return num1;
    } else {
        return num2;
    }
}

console.log(getTheHighest(7, 9));

/*
  Crea una función que indique el mayor de tres números
*/

function getMax(num1, num2, num3) {
    if ( num1 > num2 && num1 > num3) {
        return num1;
    } else if ( num2 > num1 && num2 > num3) {
        return num2; 
    } else {
        return num3;
    }
}

console.log(getMax(10, 9, 10));

/*
  Crea una función que, dados dos edades, te diga cuántos años hay entre ellas
*/

function howManyYearsApart( year1, year2) {
    return Math.abs(year1 - year2);
}

console.log(howManyYearsApart(10, 20));

/*
 Crea una función que al pasarle la nota de un examen (de 0 a 10) te devuelva la nota: suspenso, aprobado, bien, 
 notable o sobresaliente.
*/


function theMark(nota){
    if ( nota >= 0 && nota < 4.9 ) {
        return "Suspenso"
    }  else if ( nota >= 5 && nota < 5.9 ) {
        return "Aprobado"
    } else if ( nota >= 6 && nota < 7.9 ) {
        return "Bien"
    } else if ( nota >= 8 && nota < 8.9 ) {
        return "Notable"
    } else {
        return "Sobresaliente"
    }
}

console.log(theMark(9.8));

/*
  Comprueba si dado un mes(Enero, Febrero...) y un día del mes (del 1 al 31), estamos en otoño, invierno, primavera o verano. 
*/

function getSeason(month, date){
    if ( month === "Enero" || month === "Febrero" || (month === "Diciembre" && date >= 21) || (month === "Marzo" && date < 21 )) {
        return 'Es Invierno ❄️'
    } else if ( month === "Abril" || month === "Mayo" || (month === "Marzo" && date >= 21) || (month === "Junio" && date < 21 ))  {
        return 'Es Primavera 🌸'
    } else if ( month === "Julio" || month === "Agosto" || (month === "Junio" && date >= 21) || (month === "Septiembre" && date < 21 )) {
        return 'Es Verano ☀️'
    } else {
        return 'Es Otoño 🍂'
    }
   
}

console.log(getSeason( "Octubre", 22 ));


/*
  Crea una función que categorice vehículos en función de sus características. Tendrá tres parámetros: 
    - El número de ruedas
    - El tipo de motor, debe ser gasolina, electrico o manual
    - Si tiene pedales o no

  Esta función debe devolver 'coche', 'moto', 'patinete', 'bicicleta' o 'desconocido':
  - Los coches tienen 4 ruedas, no tienen pedales y pueden ser eléctricos o de gasolina.
  - Las motos solo tienen 2 rueda, pueden ser de gasolina y no tienen pedales
  - Las bicicletas solo tienen 2 ruedas y pueden ser eléctricas o manuales y tienen pedales.
  - Los patinetes solo tienen 2 ruedas, pueden ser eléctricos o manuales y no tienen pedales pedales.
  - En cualquier otro caso devuelve desconocido.
*/

function getVehicle(wheels, motor, hasPedals) {
    if ( wheels === 4 && (motor === "gasoline" || "electric") && hasPedals === false) {
        return "Es un coche"
    } else if ( wheels === 2 && (motor === "gasoline" || "electric") && hasPedals === false) {
        return "Es una moto"
    } else if ( wheels === 2 && (motor === "electric" || "manual") && hasPedals === true) {
        return "Es una bicicleta"
    } else if ( wheels === 2 && (motor === "electric" || "manual") && hasPedals === false) {
        return "Es un patinete"
    } else {
        return "Desconocido"
    }
}

console.log(getVehicle( 2 , "manual", true ));


