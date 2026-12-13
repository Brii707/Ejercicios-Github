
const gumersinda = {
    firstName: 'Gumersinda',
    lastName: 'Pérez',
    age: 17,
    city: 'Lorca'
};

const xindasvinto = {
    firstName: 'Xindasvinto',
    lastName: 'López',
    age: 34,
    city: 'Murcia'
};

function getFullName(user) {
  return user.firstName + ' ' + user.lastName;
}

function isAdult(user) {
  return user.age >= 18;
}

function describeUser(user) {
  return `${getFullName(user)} tiene ${user.age} años y vive en ${user.city}`;
}

console.log(getFullName(gumersinda));
console.log(isAdult(gumersinda));
console.log(isAdult(xindasvinto));
console.log(describeUser(xindasvinto));