'use strict';

///////////////// A CLOSER LOOK AT FUNCTIONS ////////////////

/*
const oncePerDay = function () {
  let message = 'Welcome back user';

  let count = 0;

  return function () {
    count++;
    if (count === 1) {
      console.log(message);
    } else {
      console.log('No message');
    }

    // console.log(count);
  };
};

const onceMessage = oncePerDay();
onceMessage();
onceMessage();
onceMessage();
onceMessage();
onceMessage();
*/

/*
const delayedMessage = function (waitTime) {
  const displayMessage = function () {
    console.log('This message is displayed after 5 seconds');
  };

  return function () {
    setTimeout(displayMessage, waitTime * 1000);
  };
};

const displayThisMessage = delayedMessage(5);
displayThisMessage();
*/

/*
let x = 25;
let y = 35;

const swap = function (x, y) {
  [x, y] = [y, x];
  return [x, y];
};

let swappedValues = swap(x, y);
console.log(swappedValues[0], swappedValues[1]);
*/

//
/*
const user = {
  name: 'Obani Uchechukwu',
  address: {
    city: 'Lagos',
    zipCode: 23401,
  },

  contact: {
    email: 'obanimaccharles85@gmail.com',
    phone: '08012345679',
  },
};

const {
  name,
  address: { city },
  contact: { email },
} = user;

console.log(name, city, email);
*/

if (navigator.geolocation)
  navigation.geolocation.getCurrentPosition(
    function (position) {
      const { latitude } = position.coords;
      const { longitude } = position.coords;
      console.log(`https:`);
    },
    function () {
      alert('Could not get your current location');
    }
  );

/*
const user = {
  name: 'Obani Uchechukwu',
  address: {
    city: 'Lagos',
    zipCode: 23401,
    country: 'Nigeria',
  },
  contact: {
    email: 'obanimaccharles85@gmail.com',
    phone: '08012345679',
  },
  preferences: {
    theme: 'dark',
    notifications: true,
  },
};

const {
  name,
  address: { city, country = 'Unknown' },
  contact: { email },
  preferences: { theme, notifications = false },
} = user;

console.log(name, city, country, email, theme, notifications);
*/

/*
// MORE CLOSURE EXAMPLES
let f;

const g = function () {
  const a = 23;
  f = function () {
    console.log(a * 2);
  };
};

const h = function () {
  const b = 12;
  f = function () {
    console.log(b * 2);
  };
};

g();
f();
console.dir(f);

// Re-assigning f function
h();
f();
console.dir(f);

// Example 2
const boardPassengers = function (numPassengers, waitTime) {
  const group = numPassengers / 3;
  setTimeout(function () {
    console.log(`We are now boarding ${numPassengers} passengers on the plane`);

    console.log(`There are 3 groups with ${group} passengers each`);
  }, waitTime * 1000);

  console.log(`Will start boarding in ${waitTime} secs`);
};

const group = 1000;
boardPassengers(180, 5);
*/

/*
// CLOSURES
const secureBooking = function () {
  let passengerCount = 0;

  return function () {
    passengerCount++;
    console.log(`${passengerCount} passengers`);
  };
};

const booker = secureBooking();
booker();
booker();
booker();

console.dir(booker);
*/

/*
// Immediately Invoked Function Expression (IIFE)
const runOnce = function () {
  console.log("This won't run again");
};

runOnce();

// Immediately Invoked Function Expression
(function () {
  console.log('This would run once');
})();

(() => console.log('This wont run nomo!'))();

{
  const isPrivate = 23;
  var notPrivate = 34;
}
console.log(notPrivate);
*/

/*
// THE CALL AND APPLY METHODS
const lufthansa = {
  airline: 'lufthansa',
  iataCode: 'LH',
  bookings: [],

  book(flightNum, name) {
    console.log(
      `${name} booked a seat on ${this.airline} flight ${this.iataCode}${flightNum}`
    );

    this.bookings.push({ flight: `${this.iataCode}${flightNum}`, name });
  },
};

lufthansa.book(239, 'Obani Uchechukwu');
// lufthansa.book(635, 'Obani Tochukwu');

console.log(lufthansa);

const euroWings = {
  airline: 'Eurowings',
  iataCode: 'EW',
  bookings: [],
};

const book = lufthansa.book;

// does not work because the "lufthansa.book" method is now stored in a variable which makes it a function expression, which do not get their own "this" keyword

// booker(23, 'Chigozie Victory');

// Call Method
book.call(euroWings, 29, 'Chigozie Victory');
console.log(euroWings);

// book.call(lufthansa, 49, 'Obani Tochukwu');
// console.log(lufthansa);

const swiss = {
  airline: 'Swiss Air Lines',
  iataCode: 'LX',
  bookings: [],
};

book.call(swiss, 493, 'Mary Johnson');

// Apply method
const airArr = [756, 'Buchi Emeka'];
book.apply(swiss, airArr);
// console.log(swiss);

// book.call(swiss, ...airArr);

// Bind Method
// book.call(euroWings, 23, 'Chigozie Victory');

const bookEW = book.bind(euroWings);
bookEW(23, 'Steven Williams');

const tochiAir = {
  airline: 'Tochi Air',
  iataCode: 'TC',
  bookings: [],
};

const bookTC = book.bind(tochiAir);
const bookLH = book.bind(lufthansa);
bookTC(98, 'Jonathan Majors');

const bookEW23 = book.bind(euroWings, 23);
bookEW23('Johnson Butcher');
bookEW23('Martha Cooper');

// With Event Listeners
const btnBuy = document.querySelector('.btnBuy');
lufthansa.planes = 500;
lufthansa.buyPlane = function () {
  console.log(this);

  this.planes++;
  console.log(this.planes);
};

// the "this" keyword in an addEventListener function would always to the DOM element the handler is attached to
btnBuy.addEventListener('click', lufthansa.buyPlane.bind(lufthansa));

const addTax = (rate, value) => value + value * rate;
console.log(addTax(0.1, 5000));

const addVAT = addTax.bind(null, 0.23);
console.log(addVAT(100));

const addOneTax = function (rate = 0.23) {
  return function (value) {
    return value + value * rate;
  };
};

const addedTax = addOneTax();
console.log(addedTax(1100));
console.log(addedTax(19000));

let flight = 'LH234';
const uche = {
  name: 'Obani Maccharles',
  passport: 837879393899,
};

const checkIn = function (flightNum, passenger) {
  flightNum = 'LH999';

  passenger.name = 'Mr ' + passenger.name;
};
console.log(flight);
console.log(uche);
*/

/*
// FUNCTIONS RETURNING FUNCTIONS
const greet = function (greeting) {
  return function (name) {
    console.log(`${greeting} ${name}`);
  };
};

// const greeter = greet('Hey')('Tochi');
const greeter = greet('Hey');
greeter('Tochi');
greeter('Too');

// const greet = (greeting) => {
//   return (name) => console.log(`${greeting} ${name}`);
// };
// const greeter = greet('Hey')('Tochi');
*/

/*
// FUNCTIONS ACCEPTING CALL-BACK FUNCTIONS
const oneWord = function (str) {
  return str.replaceAll(' ', '').toLowerCase();
};

const upperFirstWord = function (str) {
  const [first, ...second] = str.split(' ');
  return [first.toUpperCase(), ...second].join(' ');
};

const transformer = function (fn, str) {
  console.log(`Original String: ${str}`);
  console.log(`Transformed String: ${fn(str)}`);
};

transformer(upperFirstWord, 'Uchechukwu is the best programmer ever');

// JS uses callbacks all the time
const high6 = function () {
  // console.log('🖐 👆');
};
document.body.addEventListener('click', high6);

['Uche', 'Martha', 'Adam'].forEach(high6);
*/

/*
// FIRST CLASS AND HIGHER ORDER FUNCTIONS
*/

/*
// HOW PASSING ARGUMENTS WORKS: VALUE VS REFERENCE
let flight = 'LH234';
const uche = {
  name: 'Obani Uchechukwu',
  passport: 24739429383,
};

const checkIn = function (flightNum, passenger) {
  flightNum = 'LH387';
  passenger.name = 'Mr ' + passenger.name;

  if (passenger.passport === 24739429383) {
    alert('Checked In');
  } else {
    alert('Wrong passport');
  }
};
// checkIn(flight, uche);

// Is the same as doing...
const flightNum = flight;
const passenger = uche;

const newPassport = function (person) {
  person.passport = Math.trunc(Math.random() * 1000000000000000);
};

newPassport(uche);
checkIn(flight, uche);
console.log(flight, uche);
*/

/*
// DEFAULT PARAMETERS'
const bookings = [];

const createBooking = function (
  flightNum,
  numPassengers = 1,
  price = 300 * numPassengers,
  currency = '$'
) {
  // ES5 METHOD
  // numPassengers = numPassengers || 1;
  // price = price || 199;

  const booking = {
    flightNum,
    numPassengers,
    price,
  };
  console.log(bookings, booking);
  bookings.push(booking);
  console.log(
    `Flight ${flightNum} is on the air with ${numPassengers} passengers with each charged a fee of ${price}${currency}`
  );
};
// createBooking('LH123');
// createBooking('LH123', 300, 1200);
// createBooking('LH123', 900);
// createBooking('LH123', undefined, 900);
*/
