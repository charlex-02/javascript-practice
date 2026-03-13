'use strict';

// SECTION: NUMBERS, DATES, INTL AND TIMERS
console.log('SECTION: NUMBERS, DATES, INTL AND TIMERS');

//////////////////////////////////////////////////////////////
// LECTURES
/*
// Converting and checking numbers
console.log(23 === 23.0);

// Base 10 - 0 to 9
// Base base 2 - 0 & 1
console.log(0.1 + 0.2);
console.log(0.1 + 0.2 === 0.3);

// Conversion of string to numbers
console.log(Number('23'));
console.log(+'23');

// Parsing
console.log(Number.parseInt('30px', 10));
console.log(Number.parseInt('e23', 10));

console.log(Number.parseInt('2.5rem'));
console.log(Number.parseFloat('2.5rem'));

// Check if value is NaN
console.log(Number.isNaN(20));
console.log(Number.isNaN('20'));
console.log(Number.isNaN(+'20X'));
console.log(Number.isNaN(23 / 0));

// Checking if value is a number
console.log(Number.isFinite(20));
console.log(Number.isFinite('20'));
console.log(Number.isFinite(+'200X'));
console.log(Number.isFinite(23 / 0));

console.log(Number.isInteger(2.0));
*/

//////////////////////////////////////////////////////////////
/*
// Math and rounding
console.log(Math.sqrt(25));
console.log(25 ** (1 / 2));
console.log(8 ** (1 / 3));

console.log(Math.max(5, 18, 23, 11, 2));
console.log(Math.max(5, 18, '23', 11, 2));
console.log(Math.max(5, 18, '23px', 11, 2));

console.log(Math.min(5, 18, '23', 11, 2));

const size = '10px';

console.log(Math.PI * Number.parseFloat(size) ** 2);

console.log(Math.trunc(Math.random() * 6) + 1);

const randomInt = (min, max) =>
  // using the floor method because we need a more generalized function that works for all numbers including negative numbers
  Math.floor(Math.random() * (max - min) + 1) + min;
// 0...1 -> 0...(max - min) -> min...max
console.log(randomInt(25, 30));

// Rounding integers
console.log(Math.trunc(23.3));

console.log(Math.round(23.3));
console.log(Math.round(23.7));

console.log(Math.ceil(23.3));
console.log(Math.ceil(23.7));

console.log(Math.floor(23.3));
console.log(Math.floor('23.7'));

console.log(Math.trunc(23.3));

console.log(Math.trunc(-23.3));
console.log(Math.floor(-23.3));

// Rounding decimals (Floating point numbers)
console.log((2.7).toFixed(0));
console.log((2.7).toFixed(5));
console.log((2.345).toFixed(2));
console.log(+(2.345).toFixed(2));
*/
//////////////////////////////////////////////////////////////

//////////////////////////////////////////////////////////////
/*
// The remainder operator
console.log(5 % 2);
console.log(5 / 2); // 5 =  2 * 2 + 1

console.log(8 % 3);
console.log(8 / 3); // 8 = 2 * 3 + 1

console.log(6 % 2);
console.log(6 / 2);

console.log(7 % 2);
console.log(7 / 2);

const isEven = (n) => n % 2 === 0;

console.log(isEven(19));
console.log(isEven(25));
console.log(isEven(64));
console.log(isEven(56));

labelBalance.addEventListener('click', function () {
  [...document.querySelectorAll('.movements__row')].forEach(function (row, i) {
    if (i % 2 === 0) row.style.backgroundColor = 'lightgreen';

    if (i % 3 === 0) row.style.backgroundColor = 'lightblue';
  });
});
*/

//////////////////////////////////////////////////////////////
/*
// Numeric separators
const diameter = 287_460_000_000;
console.log(diameter);

const price = 345_99;
console.log(price);

const transferFee1 = 15_00;
const transferFee2 = 1_500;

const PI = 3.1415;
console.log(PI);

console.log(Number('230_000'));
console.log(parseInt('230_000'));
*/

//////////////////////////////////////////////////////////////
/*
// Working with BigInt
console.log(2 ** 53 - 1);
console.log(Number.MAX_SAFE_INTEGER);
console.log(2 ** 53 + 1);
console.log(2 ** 53 + 2);
console.log(2 ** 53 + 3);
console.log(2 ** 53 + 4);

console.log(637366736382728373893737298227283787382692n);
console.log(BigInt(6373667363827283));

// Operations
console.log(10000n + 10000n);
console.log(253736863929639263969629259386925935736296926992n * 100000000n);
// console.log(Math.sqrt(16n));

const huge = 229498398928028902898n;
const num = 23;
console.log(huge * BigInt(num));

// Exceptions
console.log(20n > 15);
console.log(20n === 20);
console.log(typeof 20n);
console.log(20n == 20);

console.log(huge + 'is REALLY big!!!');

// Divisions
console.log(11n / 3n);
console.log(10 / 3);
*/

//////////////////////////////////////////////////////////////
// Creating dates

/*
// Create a date
// const now = new Date();
// console.log(now);
console.log(new Date('May 20 2025 18:08:01'));
// The code below would be safe if the string was created by Javascript itself
console.log(new Date('December 19, 2002'));
// console.log(new Date()); 3:25

console.log(new Date(2037, 10, 19, 15, 23, 5));
console.log(new Date(2037, 10, 33));

console.log(new Date(0));
console.log(new Date(3 * 24 * 60 * 60 * 1000));

// Working with dates
const future = new Date(2037, 10, 19, 15, 23);
console.log(future);
console.log(future.getFullYear());
console.log(future.getMonth());
console.log(future.getDate());
console.log(future.getDay());
console.log(future.getHours());
console.log(future.getMinutes());
console.log(future.getSeconds());
console.log(future.toISOString());
console.log(future.getTime());

console.log(new Date(2142253380000));
console.log(Date.now());

future.setFullYear(2040);
console.log(future);
*/

/*
// Operations with dates
const future = new Date(2037, 10, 19, 15, 23);
// console.log(+future);

const calcDaysPassed = (date1, date2) =>
  Math.abs(date2 - date1) / (1000 * 60 * 60 * 24);

const days1 = calcDaysPassed(new Date(2037, 3, 4), new Date(2037, 3, 24));
// console.log(days1);
*/

/*
// Internationalizing Numbers
const num = 6372523.23;

const options = {
  style: 'currency',
  unit: 'celsius',
  currency: 'EUR',
  // useGrouping: false,
};

console.log('US: ', new Intl.NumberFormat('en-US', options).format(num));

console.log('Germany: ', new Intl.NumberFormat('de-DE', options).format(num));

console.log('Syria: ', new Intl.NumberFormat('ar-SY', options).format(num));

console.log(
  navigator.language,
  new Intl.NumberFormat(navigator.language, options).format(num)
);
*/

// TIMERS: setTimeout and setTimeInterval
/*
// setTimeout
const ingredients = ['olives', 'spinach', 'oil'];

const pizzaTimer = setTimeout(
  (ing1, ing2, ing3) =>
    console.log(`Here is your pizza with ${ing1} and ${ing2} and ${ing3}`),
  2000,
  ...ingredients
);

console.log('Waiting...');

if (ingredients.includes('spinach')) clearTimeout(pizzaTimer);
*/

// setInterval
/*
setInterval(() => {
  const now = new Date();
  const hour = `${now.getHours()}`.padStart(2, 0);
  const minutes = `${now.getMinutes()}`.padStart(2, 0);
  const seconds = `${now.getSeconds()}`.padStart(2, 0);
  console.log(`${hour}:${minutes}:${seconds}`);
}, 1000);
*/
