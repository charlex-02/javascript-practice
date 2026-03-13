'use strict';
console.log(`Uchechukwu would be the greatest programmer ever😎`);

// Object Oriented Programming

// Coding Challenge 2
class CarCl {
  constructor(make, speed) {
    this.make = make;
    this.speed = speed;
  }

  accelerate() {
    this.speed += 10;
    console.log(`${this.make} going at ${this.speed} km/h`);
  }

  brake() {
    this.speed -= 5;
    console.log(`${this.make} going at ${this.speed} km/h`);
  }

  get speedUS() {
    return this.speed / 1.6;
  }

  set speedUS(speed) {
    this.speed = speed * 1.6;
  }
}

const ford = new CarCl('Ford', 120);
const lambo = new CarCl('Lamborghini', 300);

lambo.accelerate();
lambo.brake();
console.log(lambo.speedUS);
lambo.speedUS = 400;
console.log(lambo);

// console.log(ford.speedUS);
// ford.speedUS = 300;
// console.log(ford);

/*
// Coding Challenge 1
// 1.
const Car = function (make, speed) {
  this.make = make;
  this.speed = speed;
};

// 2.
Car.prototype.accelerate = function () {
  this.speed += 10;
  console.log(`${this.make} is going at ${this.speed} km/h`);
};

// 3.
Car.prototype.brake = function () {
  this.speed -= 5;

  console.log(`${this.make} is going at ${this.speed} km/h`);
};

const lamborghini = new Car('Lamborghini', 205);
const lexus = new Car('Lexus', 78);

lamborghini.accelerate();
lamborghini.accelerate();
lamborghini.accelerate();
lamborghini.accelerate();
lamborghini.accelerate();
lexus.accelerate();
lexus.accelerate();
lexus.accelerate();
lexus.accelerate();

lamborghini.brake();
lamborghini.brake();
lamborghini.brake();
lamborghini.brake();
lexus.brake();
lexus.brake();
lexus.brake();
lexus.brake();
*/

/*
// A CLOSER LOOK AT FUNCTIONS

// CODING CHALLENGE 2
(function () {
  const header = document.querySelector('h1');
  header.style.color = 'yellow';

  const theBody = document.querySelector('body');
  theBody.addEventListener('click', function () {
    header.style.color = 'blue';
  });
})();
*/

// CODING CHALLENGE 1
/*
const btnAnswer = document.querySelector('.btnAnswer');
const poll = {
  question: 'What is your favourite programming language?',
  options: ['0: Javascript', '1: Python', '2: Rust', '3: C++'],
  // This generates [0,0,0,0]. More in the next section!🙄
  answers: new Array(4).fill(0),

  registerNewAnswer() {
    // remember the value of a prompt or input field is always a string
    const inumber = Number(
      prompt(
        `${this.question} \n ${this.options[0]} \n ${this.options[1]} \n ${this.options[2]} \n ${this.options[3]} \n (Write option number)`
      )
    );

    typeof inumber === 'number' &&
      inumber <= this.answers.length &&
      this.answers[inumber]++;

    this.displayResults('array');
    this.displayResults('string');
  },

  displayResults(type = 'array') {
    type === 'array'
      ? console.log(this.answers)
      : console.log(`Poll results are ${this.answers.join(', ')}`);
  },
};

// const pollRegNewAns = poll.registerNewAnswer;
// const clickPoll = pollRegNewAns.bind(poll);
btnAnswer.addEventListener('click', poll.registerNewAnswer.bind(poll));
// btnAnswer.addEventListener('click', clickPoll);

poll.displayResults.call({ answers: [5, 2, 3] }, 'string');
*/

/*
// CODING CHALLENGE
const game = {
  team1: 'Barcelona',
  team2: 'Bayern Munich',
  players: [
    [
      'Inaki',
      'Balde',
      'Martinez',
      'Cubarsi',
      'Kounde',
      'Frankie',
      'Pedri',
      'Olmo',
      'Yamal',
      'Lewandowski',
      'Raphina',
    ],

    [
      'Neuer',
      'Pavard',
      'Martinez',
      'Alaba',
      'Davies',
      'Kimmich',
      'Goretzka',
      'Coman',
      'Muller',
      'Gnabry',
      'Kane',
    ],
  ],
  score: '4:0',
  scored: ['Yamal', 'Lewandowski', 'Raphinha', 'Lewandowski', 'Bernal'],
  date: 'Dec 19th, 2037',
  odds: {
    team1: 1.33,
    x: 3.25,
    team2: 6.5,
  },
};

const gameEvents = new Map([
  [17, 'GOAL'],
  [36, 'SUBSTITUTION'],
  [47, 'GOAL'],
  [61, 'SUBSTITUTION'],
  [64, 'YELLOW CARD'],
  [69, 'RED CARD'],
  [70, 'SUBSTITUTION'],
  [72, 'SUBSTITUTION'],
  [76, 'GOAL'],
  [80, 'GOAL'],
  [92, 'YELLOW CARD'],
]);
*/

/*
let nums = [1, 2, 3, 4, 5, 6];

nums.forEach(function (num) {
  if (num % 2 === 0) {
    console.log(num * 2);
  }
});

const evenNumsDoubled = nums
  .filter((num) => num % 2 === 0)
  .map((num) => num * 2);
console.log(evenNumsDoubled);
*/

//////////////////////////////////////////////////////////////
// WORKING WITH ARRAYS \\

// CODING CHALLENGE 4

/*
const dogs = [
  { weight: 22, curFood: 250, owners: ['Alice', 'Bob'] },
  { weight: 8, curFood: 200, owners: ['Matilda'] },
  { weight: 13, curFood: 275, owners: ['Sarah', 'John'] },
  { weight: 32, curFood: 340, owners: ['Michael'] },
];

// 1.
dogs.forEach(
  (dog) => (dog.recommendedFood = Math.trunc(dog.weight ** 0.75 * 28))
);
console.log(dogs);

// 2.
const dogSarah = dogs.find((dog) => dog.owners.includes('Sarah'));
console.log(dogSarah);

dogSarah.curFood > dogSarah.recommendedFood
  ? console.log("Sarah's dog eats a lot")
  : console.log("Sarah's dog eats very little");

// 3. a
const ownersEatTooMuch = dogs
  .filter((dog) => dog.curFood > dog.recommendedFood)
  .flatMap((dog) => dog.owners);
console.log(ownersEatTooMuch);

// 3. b
const ownersEatTooLittle = dogs
  .filter((dog) => dog.curFood < dog.recommendedFood)
  .flatMap((dog) => dog.owners);

console.log(ownersEatTooLittle);

// 4.
console.log(`${ownersEatTooLittle.join(' and ')}'s dogs eat too little!`);

console.log(`${ownersEatTooMuch.join(' and ')}'s dogs eat too much!`);

// 5.
const exactFoodAmount = dogs.some((dog) => dog.curFood === dog.recommendedFood);
console.log(exactFoodAmount);

// 6.
// Uchechukwu learn how to refactor your code😒
const checkEatingOkay = (dog) =>
  dog.curFood > dog.recommendedFood * 0.9 &&
  dog.curFood < dog.recommendedFood * 1.1;

const okayFood = dogs.some(checkEatingOkay);
console.log(okayFood);

// 7.
const okayFoodAmount = dogs.filter(checkEatingOkay);
console.log(okayFoodAmount);

// 8.

// const sortedDogsArr = dogs
//   .map((dog, i, arr) => dog.recommendedFood)
//   .slice()
//   .sort((a, b) => a - b);
// console.log(sortedDogsArr);

const dogsSorted = dogs
  .slice()
  .sort((a, b) => a.recommendedFood - b.recommendedFood);
console.log(dogsSorted);
*/

/*
// CODING CHALLLENGES 2
// Data 1: [5, 2, 4, 1, 15, 8, 3]
// Data 2: [16, 6, 10, 5, 6, 1, 4]

const dogsAge = [5, 2, 4, 1, 15, 8, 3];
const dogsAge2 = [16, 6, 10, 5, 6, 1, 4];
let humanBabyAge = [];
let humanAdultAge = [];

const calcAverageHumanAge = (ages) =>
  ages
    .map((age) => (age <= 2 ? 2 * age : 16 + age * 4))
    .filter((age) => age >= 18)
    .reduce((acc, age, i, arr) => acc + age / arr.length, 0);

const avg1 = calcAverageHumanAge(dogsAge2);
const avg2 = calcAverageHumanAge(dogsAge);
console.log(avg1, avg2);
*/

/*
// CODING CHALLENGE 1

const dataJulia = [3, 5, 2, 12, 7];
const dataKate = [4, 1, 15, 8, 3];

// const dataJulia2 = [9, 16, 6, 8, 3];
// const dataKate2 = [10, 5, 6, 1, 4];

const checkDogs = function (dogsJulia, dogsKate) {
  // console.log(dogsJulia.slice(1, 4));
  // dogsJulia.splice(0, 1);
  // console.log(dogsJulia.splice(dogsJulia.length - 1));

  dogsJulia.splice(4);
  dogsJulia.splice(-1, 1);
  dogsJulia.splice(0, 1);
  // console.log(dogsJulia.splice(4));
  console.log(dogsJulia);

  const newDogs = dogsJulia.concat(dogsKate);
  console.log(newDogs);

  newDogs.forEach(function (mov, i, arr) {
    const ageCheck =
      mov > 3 ? `is an adult, and is ${mov} years old` : 'is still a puppy🐶';
    const dogData = `Dog number ${i + 1} ${ageCheck}`;
    console.log(dogData);
  });
};
checkDogs(dataJulia, dataKate);
*/
//////////////////////////////////////////////////////////////

/*
/////////////////////////////////////////////////
// CODING CHALLENGE 4
document.body.append(document.createElement('textarea'));
document.body.append(document.createElement('button'));

// const theButton = document.body.append(document.createElement('button'));
const button = document.querySelector('button');

button.addEventListener('click', function () {
  const text = document.querySelector('textarea').value;
  const lines = text.split('\n');

  for (const [index, line] of lines.entries()) {
    const trimmed = line.trim().toLowerCase();
    const parts = trimmed.split('_');
    const camelCase = parts
      .map((part, i) =>
        i === 0 ? part : part[0].toUpperCase() + part.slice(1)
      )
      .join('');
    console.log(camelCase.padEnd(25) + '✅'.repeat(index + 1));
  }
});
*/

//for (const theVariable of variableNames) const button = document.querySelector('button');
// const text = document.querySelector('textarea').value;
// const rows = text.split('\n');
// button.addEventListener('click', function () {
//   for (const row of rows) {
//     const [first, second] = row.toLowerCase().trim().split('_');
//     console.log(row);
//     if (second) {
//       const output = `${first}${second.replace(
//         second[0],
//         second[0].toUpperCase()
//       )}`;
//       console.log(output);
//     } else {
//       console.log(row);
//     }

//     // console.log(output, first, second);
//   }
// });

// console.log(text);
// my solution
// const convertToCamel = function (theWord) {
//   const theSplit = theWord.split(' ');
//   const finalWord = [];
//   for (const aSplit of theSplit) {
//     const [firstWord, lastWord] = aSplit;
//     finalWord.push(
//       firstWord.toLowerCase() + lastWord[0].toUpperCase() + lastWord.slice(1)
//     );
//   }
//   return finalWord.join('_');
// };

// // console.log(convertToCamel('underscore_case'));
// document.querySelector('button').addEventListener('click', convertToCamel);

/*
/////////////////////////////////////////////////
// CODING CHALLENGE 3

// 1)
const events = new Set([...gameEvents.values()]);
console.log(events);

// 2)
console.log('CHALLENGE 2');
gameEvents.delete(64);
console.log(gameEvents);

// 3)
// console.log('CHALLENGE 3');
// const eventKeys = [...gameEvents.keys()];
// // console.log(...gameEvents.keys());
// let sum = 0;
// let avg;
// for (let i = 0; i < eventKeys.length; i++) {
//   sum += eventKeys[i];
//   avg = sum / 90;
// }

// console.log(`An event happened, on average every ${Math.trunc(avg)} minutes`);

// 3)
const time = [...gameEvents.keys()].pop();
console.log(time);
console.log(
  `An event happened, on average, every ${time / gameEvents.size} minutes`
);

// 4)
for (const [minute, event] of gameEvents) {
  console.log(
    `${minute <= 45 ? '[FIRST' : '[SECOND'} HALF]: ${minute} ${event}`
  );
}
*/

/*
/////////////////////////////////////////////////////
// CODING CHALLENGE 2
// 1)
const gameScore = game.scored.entries();
for (const [i, playerScore] of gameScore) {
  console.log(`Goal ${i + 1} ${playerScore}`);
}

// 2)
const theOdds = Object.values(game.odds);
let avg = 0;
for (const odd of theOdds) avg += odd;
avg /= theOdds.length;
console.log(avg);

// 3)
for (const [team, odd] of Object.entries(game.odds)) {
  const teamStr = team === 'x' ? 'draw' : `victory ${game[team]}`;
  console.log(`Odd of ${teamStr} ${odd}`);
}

// 4)
*/

/*
//////////////////////////////////////////////////////////
// CODING CHALLENGE 1
 
// 1)
const [players1, players2] = game.players;
// console.log(players1, players2);

// 2)
const [gk, ...fieldPlayers] = players1;
// console.log(fieldPlayers, gk);

// 3)
const allPlayers = [...players1, ...players2];
// console.log(allPlayers);

// 4)
const players1Final = [...players1, 'Gavi', 'Roberto', 'Bernal'];
console.log(players1Final);

// 5)
const {
  odds: { team1, x: draw, team2 },
} = game;
console.log(draw);

// 6)
const printGoals = function (...playerNames) {
  console.log(`${playerNames} scored ${playerNames.length} goals`);
};

printGoals(...game.scored);

// 7)
console.log(team2 > team1 && 'Team 1 is more likely to win');
*/
