'use strict';

const weekDays = ['mon', 'tue', 'wed', 'thur', 'fri', 'sat', 'sun'];

const openingHours = {
  [weekDays[3]]: {
    open: 12,
    close: 22,
  },
  [weekDays[4]]: {
    open: 11,
    close: 23,
  },
  [weekDays[5]]: {
    open: 0, // Open 24 hours
    close: 24,
  },
};

const restaurant = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: [
    'Focaccia',
    'Bruschetta',
    'Garlic Bread',
    'Caprese Salad',
    33,
    76,
    'Pillow',
  ],
  mainMenu: ['Pizza', 'Pasta', 'Risotto', 34, 78, 'Biza'],

  // ES6 object literals
  openingHours,

  // ES6 Methods
  order(starterIndex, mainIndex) {
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
  },

  orderDelivery({
    // Default values
    starterIndex = 1,
    mainIndex = 0,
    time = '20:00',
    address,
    custName = 'Tochukwu',
  }) {
    console.log(
      `Order received! ${this.starterMenu[starterIndex]} and ${this.mainMenu[mainIndex]} will be delivered to ${custName} at address ${address} by time ${time}`
    );
  },

  orderPasta: function (ing1, ing2, ing3) {
    console.log(`Here is your delicious pasta with ${ing1}, ${ing2}, ${ing3}`);
  },

  orderPizza(mainIngredient, ...otherIngredients) {
    console.log(mainIngredient);
    console.log(otherIngredients);
    console.log(
      `I just ordered a slice of pizza with ${mainIngredient} and ${otherIngredients}`
    );
  },
};

// Real-world example
const ingredients = [
  prompt("Let's make pasta! Ingredients 1?"),
  prompt('Ingredient 2'),
  prompt('Ingredient 3'),
];
console.log(ingredients);

// restaurant.orderPasta(ingredients[0], ingredients[1], ingredients[2]);
restaurant.orderPasta(...ingredients);

/*
/////////////////////////////////////////////////////
// String methods practice
const flights =
  '_Delayed_Departure;fao8374893298;txl3767267222;11:25+_Arrival;bru936936938620;fao7269236969;11:45+_Delayed_Arrival;hel64739739803;fao729253031;12:05+_Departure;fao397698460;lis398389836390;12:30';

const flight = flights.split('+');
const convertString = (str) => str.slice(0, 3).toUpperCase();

for (const theFlight of flight) {
  // console.log(theFlight);
  const [theEvent, from, to, time] = theFlight.split(';');
  // console.log(theEvent);
  const theMessage = `${
    theEvent.startsWith('_Delayed') ? '🔴' : ''
  }${theEvent.replaceAll('_', ' ')} from ${convertString(
    from
  )} to ${convertString(to)} at (${time.replace(':', 'h')})`.padStart(55);
  console.log(theMessage);
}
*/

/*
/////////////////////////////////////////////////////
// WORKING WITH STRINGS part 3
console.log('a+very+nice+string'.split('+'));
console.log('Obani MacCharles'.split(' '));

const [firstName, lastName] = 'Obani MacCharles'.split(' ');
console.log(firstName.toUpperCase());

const newName = ['Mr.', firstName, lastName.toUpperCase()].join(' ');
console.log(newName);

const nameCapitalize = function (names) {
  const splitNames = names.split(' ');
  const namesUpper = [];
  for (const name of splitNames) {
    // namesUpper.push(name.replace(name[0], name[0].toUpperCase()));
    namesUpper.push(name[0].toUpperCase() + name.slice(1));
  }
  console.log(namesUpper.join(' '));
};

nameCapitalize('obani maccharles uchechukwu');

// const nameCapitalize = function (thePassenger) {
//   const theName = thePassenger.split(' ');
//   // console.log(theName);
//   const [firstN, secondN, thirdN, fourthN] = theName;
//   const newN = [
//     firstN[0].toUpperCase() + firstN.slice(1),
//     secondN[0].toUpperCase() + secondN.slice(1),
//     thirdN[0].toUpperCase() + thirdN.slice(1),
//     fourthN[0].toUpperCase() + fourthN.slice(1),
//   ].join(' ');
//   console.log(newN);
// };

nameCapitalize('jessica ann smith davis');
nameCapitalize('obani uchechukwu macCharles maduka');
nameCapitalize('obani tochukwu eric');

// Padding
const message = 'Go to gate 23!';
console.log(message.padStart(25, '+').padEnd(35, '+'));
console.log('Uchechukwu'.padStart(23, '+').padEnd(30, '+'));

const maskedCreditCard = function (theNumber) {
  const str = String(theNumber);
  const theStr = str.slice(-4);
  return theStr.padStart(str.length, '*');
};

console.log(maskedCreditCard(8655966070708695));
console.log(maskedCreditCard('7916961028782149639269186298'));

// Repeat
const message2 = 'Bad weather... All Departures Delayed... ';
console.log(message2.repeat(9));

const planesInLine = function (n) {
  console.log(`There are ${n} planes in line ${'🛫'.repeat(n)}`);
};

planesInLine(9);
planesInLine(19);
*/

/*
/////////////////////////////////////////////////////
// WORKING WITH STRINGS part 2
const airline = 'TAP Air Portugal';

console.log(airline.toUpperCase());
console.log(airline.toLowerCase());

// Fix capitalization in name
const passenger = 'jOnAs';
const correctName =
  passenger[0].toUpperCase() + passenger.slice(1).toLowerCase();
console.log(correctName);

const correctPassengerName = function (passengers) {
  const theCorrectName =
    passengers[0].toUpperCase() + passengers.slice(1).toLowerCase();
  console.log(theCorrectName);
};

correctPassengerName('mAcCharLes');
correctPassengerName('tocHUkwu');
correctPassengerName('chIZurUm');
correctPassengerName('eMilIa');

// Comparing emails
const email = 'hello@jonas.io';
const loginEmail = '  Hello@Jonas.io \n';

// const correctEmail = loginEmail.toLowerCase();
// const finalEmail = correctEmail.trim();
// console.log(finalEmail);

const correctEmail = loginEmail.toLowerCase().trim();
console.log(correctEmail);

const checkCorrectEmail = function (correctE, wrongE) {
  const theCheck = wrongE.toLowerCase().trim();
  console.log(correctE === theCheck);
  console.log(correctE, theCheck);
};

checkCorrectEmail(
  'obanimaccharles85@gmail.com',
  '  obanimaccharles85@gmail.com \n'
);

// replacing parts of string
const priceGB = '350,89£';
const priceUS = priceGB.replace('£', '$').replace(',', '.');
console.log(priceUS);

const announcement =
  'All passengers come to boarding door 23. Boarding door 23!';

// console.log(announcement.replaceAll('door', 'gate'));
console.log(announcement.replace(/door/g, 'gate'));

// Booleans
const plane = 'Airbus A592neo';
console.log(plane.includes('A592'));
console.log(plane.startsWith('Air'));

if (plane.startsWith('Airbus') && plane.endsWith('neo')) {
  console.log('Part of the NEW Airbus family!');
}

// Practice exercise
const checkBaggage = function (items) {
  const itemsLower = items.toLowerCase();

  if (itemsLower.includes('knife') || itemsLower.includes('gun')) {
    console.log('Get tf out this mf😒👉');
  } else {
    console.log('Welcome to the plane sir😉');
  }
};
checkBaggage('I have a laptop, Food and a pocket Knife');
checkBaggage('Socks and camera');
checkBaggage('Got some snacks and a gun for protection');
*/

/*
/////////////////////////////////////////////////////
// WORKING WITH STRINGS part 1
const airline = 'TAP Air Portugal';
const plane = 'A788';

console.log(plane[0]);
console.log(plane[1]);
console.log(plane[2]);
console.log('B974'[2]);

console.log(airline.length);
console.log('B974'.length);

console.log(airline.indexOf('r'));
console.log(airline.lastIndexOf('r'));
console.log(airline.indexOf('Portugal'));

console.log(airline.slice(5, 7));

console.log(airline.slice(0, airline.indexOf(' ')));
console.log(airline.slice(airline.lastIndexOf(' ') + 1));

console.log(airline.slice(-2));
console.log(airline.slice(3, -5));

const checkMiddleSeat = function (seat) {
  // B and E are middle seats
  const theSeat = seat.slice(-1);
  if (theSeat === 'B' || theSeat === 'E') {
    console.log('You got the middle seat😒');
  } else {
    console.log('You got lucky bro!😎');
  }
};

checkMiddleSeat('11B');
checkMiddleSeat('23C');
checkMiddleSeat('3E');
*/

/*
/////////////////////////////////////////////////////
// MAPS ITERATION
const question = new Map([
  ['question', 'What is the best programming language in the world?'],
  [1, 'C'],
  [2, 'Java'],
  [3, 'Javascript'],
  ['correct', 3],
  [true, 'Correct'],
  [false, 'Try again'],
]);

console.log(question.get('question'));
for (const [key, value] of question) {
  if (typeof key === 'number') {
    console.log(`Answer ${key}: ${value}`);
  }
}
// const answer = Number(prompt('Your answer'));
const answer = 3;
console.log(question.get(question.get('correct') === answer));

// Convert object to map
console.log(Object.entries(openingHours));
const hoursMap = new Map(Object.entries(openingHours));
console.log(hoursMap);

console.log(question);

// Convert map to array
console.log([...question]);
console.log([...question.entries()]);
console.log([...question.keys()]);
console.log([...question.values()]);

// if (answer === 3) {
//   console.log(question.get(true));
// } else {
//   console.log(question.get(false));
// }
*/

/*
/////////////////////////////////////////////
// MAPS: fundamentals
const rest = new Map();
rest.set('name', 'Classico Italiano');
rest.set(1, 'Firenze, Italy');
console.log(rest.set(2, 'Lisbon, Portugal'));

rest
  .set('categories', ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'])
  .set('open', 12)
  .set('close', 23)
  .set(true, 'We are open :D')
  .set(false, 'We are closed :(');

console.log(rest.get('name'));
console.log(rest.get(false));

const time = 8;
console.log(rest.get(time > rest.get('open') && time < rest.get('close')));

console.log(rest.has('categories'));
rest.delete(2);
// rest.clear();
const arr = [1, 2];
rest.set(arr, 'test');
rest.set(document.querySelector('button'), 'The Buttons');
console.log(rest);
console.log(rest.size);

console.log(rest.get(arr));
*/

/*
//////////////////////////////////////////
// SETS 
const ordersSet = new Set([
  'Pasta',
  'Pizza',
  'Pizza',
  'Risotto',
  'Pasta',
  'Pizza',
]);
console.log(ordersSet);

console.log(new Set('Jonas'));

console.log(ordersSet.size);
console.log(ordersSet.has('Pizza'));
console.log(ordersSet.has('Sardine'));
ordersSet.add('Garlic Bread');
ordersSet.add('Garlic Bread');
ordersSet.delete('Risotto');
// ordersSet.clear();
console.log(ordersSet);

for (const order of ordersSet) console.log(order);

// Example

const staff = ['Waiter', 'Chef', 'Waiter', 'Manager', 'Chef', 'Waiter'];

const newStaff = [...new Set(staff)];
console.log(newStaff);

console.log(
  new Set(['Waiter', 'Chef', 'Waiter', 'Manager', 'Chef', 'Waiter']).size
);

console.log(new Set('Uchechukwu').size);
*/

/*
//////////////////////////////
// LOOPING OBJECTS, OBJECT KEYS, VALUES AND ENTRIES
// Property NAMES
const properties = Object.keys(openingHours);
console.log(properties);
let openStr = `We are open on ${properties.length} days which are: `;

for (const day of properties) {
  openStr += `${day}, `;
}
console.log(openStr);

// Property VALUES
const values = Object.values(openingHours);
console.log(values);

const theEntries = Object.entries(openingHours);
// console.log(theEntries);

for (const [key, { open, close }] of theEntries) {
  // const open = restaurant.openingHours[key]?.open ?? 'closed';
  // const close = restaurant.openingHours[key]?.close ?? 'closed';
  console.log(`On ${key} we open at ${open} and close at ${close}`);
}
*/

/*
////////////////////////////////////////////////
// OPTIONAL CHAINING

// Without optional chaining
if (restaurant.openingHours && restaurant.openingHours.mon)
  console.log(restaurant.openingHours.mon.open);

// WITH OPTIONAL CHAINING
console.log(restaurant.openingHours.mon?.open);
console.log(restaurant.openingHours?.mon?.open);

const days = ['mon', 'tue', 'wed', 'thur', 'fri', 'sat', 'sun'];
for (const day of days) {
  const open = restaurant.openingHours[day]?.open ?? 'closed';
  const close = restaurant.openingHours[day]?.close || 'closed';
  console.log(`On ${day} we open at ${open} and close at ${close}`);
}

// Optional Chaining (Methods)
console.log(restaurant.order?.(0, 1) ?? 'Method does not exist');
console.log(restaurant.kilFish?.() ?? 'Method does not exist');

// Arrays
const users = [
  { name: 'Jonas', email: 'hello@jonas.io' },
  { name: 'Charles', email: 'obanimaccharles85@gmail.com' },
  { name: 'Tochukwu', email: 'obanitochukwu@gmail.com' },
];

console.log(users[2]?.email ?? 'User email not available');
console.log(users[4]?.name ?? 'User email not available');

if (users[1]) {
  console.log(users[1].email);
}
*/

/*
// THE FOR-OF LOOP
const menu = [...restaurant.starterMenu, ...restaurant.mainMenu];

for (const item of menu) console.log(item);

for (const [i, el] of menu.entries()) {
  // console.log(item);          
  // console.log([...menu.entries()]);
  // console.log(`${item[0] + 1}: ${item[1]}`);
  console.log(`${i + 1}: ${el}`);
}
*/

/*
const rest1 = {
  name: 'Capri',
  // numGuests: 20,
  numGuests: 0,
};

const rest2 = {
  name: 'La Piazza',
  owner: 'Giovanni Rossi',
};

// The OR Assignment operator
// rest1.numGuests = rest1.numGuests || 40;
// rest2.numGuests = rest2.numGuests || 40;
// rest1.numGuests ||= 40;
// rest2.numGuests ||= 40;

// Nullish Assignment Operator
rest1.numGuests ??= 40;
rest2.numGuests ??= 40;

// The AND Assignment Operator
// rest1.owner = rest1.onwer && '<Anonymous>';
// rest2.owner = rest2.owner && '<Anonymous>';

rest1.owner &&= '<Anonymous>';
rest2.owner &&= '<Anonymous>';

console.log(rest1, rest2);
*/

/*
////////////////////////////////////////////////////
// The Nullish Coalescing Operator
restaurant.numGuests = 0;
// const guests = restaurant.numGuests || 25;
// console.log(guests);

const guestCorrect = restaurant.numGuests ?? 25;
console.log(guestCorrect);
*/

/*
////////////////////////////////////////////////////
// Short Circuiting (&& and ||)
console.log('---------OR----------');

console.log(5 || 'Jonas');
console.log('' || 'Jonas');
console.log(true || 0);
console.log(undefined || null);

console.log(undefined || 0 || '' || 'Hello' || 23 || null);

restaurant.numGuests = 0;
const guests1 = restaurant.numGuests ? restaurant.numGuests : 10;
console.log(guests1);

const guests2 = restaurant.numGuests || 25;
console.log(guests2);

console.log('------------AND------------');
console.log(0 && 'Jonas');
console.log(8 && 9 && 7 && 'MacCharles' && 'Tochi' && 'UC');
console.log(8 && 9 && 7 && 0 && 'Tochi' && 'UC');

// Practical Example
if (restaurant.orderPizza) {
  // restaurant.orderPizza('mushrooms', 'spinach');
}

restaurant.orderPizza && restaurant.orderPizza('mushrooms', 'spinach');
*/

/*
/////////////////////////////////////////////////////////////
// Rest pattern and parameters
// Destructuring

// SPREAD, BECAUSE ON THE RIGHT SIDE OF =
const arr = [1, 2, ...[3, 4]];

// REST, BECAUSE ON THE LEFT SIDE OF =
const [a, b, ...others] = [1, 2, 3, 4, 5];
// console.log(a, b, others);

const [pizza, , risotto, ...otherFood] = [
  ...restaurant.mainMenu,
  ...restaurant.starterMenu,
];

// console.log(pizza, risotto, otherFood);

// 1) Objects
const { sat, ...weekDays } = restaurant.openingHours;
// console.log(weekDays);

// 2) functions
const add = function (...numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) sum += numbers[i];
  console.log(sum);
};
add(5, 8);
add(7, 6, 5, 5, 4, 3);
add(5, 3, 7, 8, 9, 1);

const x = [4, 4, 4];
add(...x);
console.log(x);

restaurant.orderPizza('Uchechukwu', 'mushrooms');
*/

/*
////////////////////////////////////////////////
// The SPREAD OPERATOR (...)

const arr = [7, 8, 9];
const badNewArr = [1, 2, arr[0], arr[1], arr[2]];
console.log(badNewArr);

const newArr = [1, 2, ...arr];
console.log(newArr);

console.log(...newArr);

// Completely new menu, we are not manipulating the mainMenu
const newMenu = [...restaurant.mainMenu, 'Gnocci'];
console.log(newMenu);

// Copy array
const mainMenuCopy = [...restaurant.mainMenu];

// Join 2 arrays or more
const menu = [...restaurant.starterMenu, ...restaurant.mainMenu];
console.log(menu);

const str = 'Jonas';
const letters = [...str, ' ', 'S.'];
console.log(letters);
console.log(...str);

// Real-world example
const ingredients = [
  // prompt("Let's make pasta! Ingredients 1?"),
  // prompt('Ingredient 2'),
  // prompt('Ingredient 3'),
  ];
  console.log(ingredients);

// restaurant.orderPasta(ingredients[0], ingredients[1], ingredients[2]);
restaurant.orderPasta(...ingredients);

// Objects
const newRestaurant = { foundedIn: 2027, ...restaurant, founder: 'Uchechukwu' };
console.log(newRestaurant);

const restaurantCopy = { ...restaurant };
restaurantCopy.name = 'Ristorante Roma';
console.log(restaurantCopy.name);
console.log(restaurant.name);
*/

/*
// DESTRUCTURING OBJECTS
restaurant.orderDelivery({
  time: '22:30',
  address: 'Via del Sole, 21',
  mainIndex: 2,
  starterIndex: 2,
  custName: 'Uchechukwu',
  });
  
  restaurant.orderDelivery({
    address: 'Via del Sole, 21',
    starterIndex: 1,
    });
    
    const { name, openingHours, categories } = restaurant;
    console.log(name, openingHours, categories);
    
    const {
      name: restaurantName,
      openingHours: hours,
      categories: tags,
} = restaurant;
console.log(restaurantName, hours, tags);

// Default values for objects
const { menu = [], starterMenu: starters = [] } = restaurant;
console.log(menu, starters);

// Mutating variables for objects
let a = 111;
let b = 999;
const obj = { a: 23, b: 7, c: 14 };
({ a, b } = obj);
console.log(a, b);

// Nested Objects
const {
  fri: { open: o, close: c },
} = restaurant.openingHours;
console.log(o, c);
*/

/*
//////////////////////////////////////////////////////////////
// DESTRUCTURING ARRAYS //
//////////////////////////////////////////////////////////////
const arr = [2, 3, 4];
const a = arr[0];
const b = arr[1];
const c = arr[2];

const [x, y, z] = arr;
console.log(x, y, z);
console.log(arr);

let [main, , secondary] = restaurant.categories;
console.log(main, secondary);

// Switching Variables Without destructuring
// const temp = main;
// main = secondary;
// secondary = temp;
// console.log(main, secondary);

// Using Destructuring
[main, secondary] = [secondary, main];
console.log(main, secondary);

// Receive 2 return values from a function
const [starter, mainCourse] = restaurant.order(3, 2);
console.log(starter, mainCourse);

// Nested Destructuring
const nested = [2, 4, [5, 6]];
// const [i, , j] = nested;
// console.log(i, j);

const [i, , [j, k]] = nested;
console.log(i, j, k);

// Default values
const [p = 1, q = 1, r = 1] = [8];
console.log(p, q, r);
*/
