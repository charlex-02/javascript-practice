'use strict';

// const { act } = require('react');

// const restaurant = {
//   name: 'Clasico Italiano',
//   newLocation: 'Via Angelo Tavanti 23, Firenze, Italy',
//   categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
//   starterMenu: [
//     'Focaccia',
//     'Bruschetta',
//     'Garlic Bread',
//     'Caprese Salad',
//     [23, 45, 12, 33],
//   ],
//   mainMenu: ['Pizza', 'Pasta', 'Risotto'],

//   oldMenu: {
//     firstFood: 'Garri',
//     secondFood: 'Moi Moi',
//     thirdFood: 'Beans',
//   },

//   orderPasta(ing1, ing2, ing3) {
//     console.log(`Here is your pasta with ${ing1}, ${ing2} and ${ing3}`);
//   },
// };

// const ingredients = [
//   prompt("Let's make food! Ingredient 1"),
//   prompt('Ingredient 2'),
//   prompt('Ingredient 3'),
// ];

// restaurant.orderPasta(...ingredients);

// const add = function (...numbers) {
//   let sum = 0;
//   for (let i = 0; i < numbers.length; i++) sum += numbers[i];
//   console.log(sum);
// };

// add(1, 2, 3, 4);
// add(4, 3, 2, 1);
// add(5, 6, 7, 8);

// for (let i = 1; i <= 12; i++) {
//   console.log(`This is push-up repetition ${i}`);
// }

// function logger() {
//   console.log('This is a log function!!');
// }

// logger();

// function fruitProcessor(apples, oranges) {
//   console.log(apples, oranges);

//   const juice = `This is a smoothie with ${apples} apples and ${oranges} oranges`;

//   return juice;
// }

// const appleJuice = fruitProcessor(7, 9);
// console.log(appleJuice);

// const fruitMaker = function (pineapples, mangoes) {
//   console.log(pineapples, mangoes);

//   const myJuice = `This is another smoothie with ${pineapples} pineapples and ${mangoes} mangoes `;

//   return myJuice;
// };

// const myFruitMaker = fruitMaker(4, 5);
// const anotherFruitMaker = fruitMaker(9, 3);
// console.log(myFruitMaker);
// console.log(anotherFruitMaker);

// function calcAge(birthYear) {
//   return 2025 - birthYear;
// }

// console.log(calcAge(2002));

// const calcAverage = (a, b, c) => (a + b + c) / 3;

// let averageDolphins = calcAverage(44, 23, 71);
// // console.log(averageDolphins);

// let averageKoalas = calcAverage(65, 54, 49);
// // console.log(averageKoalas);

// averageDolphins = calcAverage(85, 54, 41);
// console.log(averageDolphins);

// averageKoalas = calcAverage(23, 34, 27);
// console.log(averageKoalas);

// const checkWinner = function (avgDolphins, avgKoalas) {
//   if (avgDolphins >= 2 * avgKoalas) {
//     return `Dolphins win (${avgDolphins} vs ${avgKoalas})`;
//   } else if (avgKoalas >= 2 * avgDolphins) {
//     return `Koalas win (${avgKoalas} vs ${avgDolphins})`;
//   } else {
//     return `No team wins`;
//   }
// };

// const winner = checkWinner(averageDolphins, averageKoalas);
// // const winner = checkWinner(46, 56);
// console.log(winner);

// Arrow function

// const calcAverage = (a, b, c) => (a + b + c) / 3;

// let averageDolphins = calcAverage(44, 23, 71);
// // console.log(averageDolphins);

// let averageKoalas = calcAverage(65, 54, 49);
// // console.log(averageKoalas);

// averageDolphins = calcAverage(85, 54, 41);
// console.log(averageDolphins);

// averageKoalas = calcAverage(23, 34, 27);
// console.log(averageKoalas);

// const checkWinner = function (avgDolphins, avgKoalas) {
//   if (avgDolphins >= 2 * avgKoalas) {
//     return `Dolphins win (${avgDolphins} vs. ${avgKoalas})`;
//   } else if (avgKoalas >= 2 * avgDolphins) {
//     return `Koalas win (${avgKoalas} vs. ${avgDolphins})`;
//   } else return `No team wins`;
// };

// const winner = checkWinner(averageDolphins, averageKoalas);
// console.log(winner);

// function cutFruitPieces(fruit) {
//   return fruit * 4;
// }

// function fruitProcessor(apples, oranges) {
//   const juice = `Juice with ${cutFruitPieces(
//     apples
//   )} apples and ${cutFruitPieces(oranges)} oranges`;
//   return juice;
// }

// const slicedFruits = fruitProcessor(2, 5);
// console.log(slicedFruits);

// const calcAge = function (birthYear) {
//   return 2037 - birthYear;
// };

// const yearsUntilRetirement = function (birthYear, firstName) {
//   const age = calcAge(birthYear);
//   const retirement = 65 - age;

//   if (retirement > 0) {
//     return retirement;
//   } else {
//     return -1;
//   }
//   // return `${firstName} retires in ${retirement} years`;
// };

// console.log(yearsUntilRetirement(2002, 'Uche'));
// console.log(yearsUntilRetirement(1930, 'Uche'));

// const markMass = 78;
// const markHeight = 1.69;
// const johnMass = 92;
// const johnHeight = 1.95;

// const markBmi = markMass / markHeight ** 2;
// const johnBmi = johnMass / johnHeight ** 2;

// console.log(`markBMI ${markBmi}`);
// console.log(`johnBMi ${johnBmi}`);

// const markHigherBMI = markBmi > johnBmi;
// console.log(markHigherBMI);

// const markMiller = {
//   fullName: 'Mark Miller',
//   mass: 78,
//   height: 1.69,
//   calcBMI() {
//     return this.mass / this.height ** 2;
//   },
// };

// const markMillerBMI = markMiller.calcBMI();
// console.log(markMillerBMI);

// const johnSmith = {
//   fullName: 'John Smith',
//   mass: 92,
//   height: 1.95,
//   calcBMI() {
//     const BMI = this.mass / this.height ** 2;
//     console.log(
//       `${this.fullName}'s BMI (${Math.round(
//         BMI
//       )}) is higher than Mark's (${Math.round(markMillerBMI)})`
//     );
//     // return BMI;
//   },
// };

// johnSmith.calcBMI();

// const day = 'Sunday';

// switch (day) {
//   case 'Monday':
//     console.log('Today is Monday');
//     break;

//   case 'Tuesday':
//     console.log('Go for a coding meetup');
//     break;

//   case 'Wednesday':
//     console.log('Code your business app');
//     break;

//   default:
//     console.log('Day is undefined');
// }

//

// const hasDriversLicense = true;
// const hasGoodVision = true;
// const isTired = false;

// const shouldDrive = hasDriversLicense && hasGoodVision && !isTired;

// if (shouldDrive) {
//   console.log('Sarah is able to drive');
// } else {
//   console.log('Sarah go and rest!😒');
// }

// const dolphinsAverage = (100 + 100 + 100) / 3;
// console.log(dolphinsAverage);

// const koalasAverage = (100 + 100 + 100) / 3;
// console.log(koalasAverage);

// if (dolphinsAverage >= 100 && dolphinsAverage > koalasAverage) {
//   console.log('Dolphins una don win');
// } else if (koalasAverage >= 100 && koalasAverage > dolphinsAverage) {
//   console.log('Koalas una don win');
// } else {
//   console.log('Make una two rest!');
// }

// let tip;

// const bill = 430;

// const stevenTip =
//   bill >= 50 && bill <= 300
//     ? (tip = bill * (15 / 100))
//     : (tip = bill * (20 / 100));

// console.log(
//   `The bill was ${bill} and the tip was ${bill * tip} and the total value ${
//     bill + tip
//   }`,
//   tip
// );

// const calcTip = function (bill) {
//   const tip = bill >= 50 && bill <= 300 ? bill * (15 / 100) : bill * (20 / 100);
//   return tip;
// };

// console.log(calcTip(100));

// const bills = [125, 555, 44];

// const tips = [];

// const total = [];

// for (let i = 0; i < bills.length; i++) {
//   tips.push(calcTip(bills[i]));
//   total.push(bills[i] + tips[i]);
// }

// console.log(tips);
// console.log(total);

// const uche = {
//   firstName: 'Uchechukwu',
//   lastName: 'Obani',
//   job: 'Programmer',
//   friends: ['Amanda', 'Mharv', 'Naz'],
//   hasDriversLicense: false,

//   calcAge(birthYear) {
//     this.age = 2025 - birthYear;
//     return this.age;
//   },

//   getSummary() {
//     return `${this.firstName} is a ${this.calcAge(2002)}-year old ${
//       this.job
//     } and he has ${this.hasDriversLicense ? 'a' : 'no'} driver's license`;
//   },
// };

// const info = prompt(
//   'What do you want to know about Uche? Choose between firstName, lastName, age, job and friends'
// );

// console.log(uche[info]);
// console.log(typeof info);

// console.log(
//   `${uche.firstName} has ${uche.friends.length} friends, and his best friend is called ${uche.friends[0]}`
// );

// console.log(uche.getSummary());

// const uche = [
//   'Uchechukwu',
//   'Obani',
//   2025 - 2002,
//   'teacher',
//   ['Amanda', 'Mharv', 'Naz'],
//   true,
// ];

// const types = [];

// for (let i = 0; i < uche.length; i++) {
//   console.log(uche[i], typeof uche[i]);
//   types.push(typeof uche[i]);
// }

// console.log(types);

// const years = [1991, 1992, 1993, 1994, 1995, 1996];

// const ages = [];

// for (let i = 0; i < years.length; i++) {
//   ages.push(2025 - years[i]);
// }

// console.log(ages);

// for (let i = 0; i < uche.length; i++) {
//   // if (typeof uche[i] !== 'string') continue;

//   console.log(uche[i], typeof uche[i]);
// }

// const mark = {
//   fullName: 'Mark Miller',
//   mass: 78,
//   height: 1.69,

//   calcBMI() {
//     this.bmi = this.mass / this.height ** 2;
//     return this.bmi;
//   },
// };

// const john = {
//   fullName: 'John Smith',
//   mass: 92,
//   height: 1.95,

//   calcBMI() {
//     this.bmi = this.mass / this.height ** 2;
//     return this.bmi;
//   },
// };

// if (mark.calcBMI() > john.calcBMI()) {
//   console.log(
//     `${mark.fullName}'s BMI ${Math.round(mark.calcBMI())} is higher than ${
//       john.fullName
//     }'s ${john.calcBMI()}`
//   );
// } else {
//   console.log(
//     `John's BMI ${Math.round(
//       john.calcBMI()
//     )} is greater than Mark's ${mark.calcBMI()}`
//   );
// }
