'use strict';
/*const country = "Nigeria";
const continent = "Africa";
let population = 350;

console.log(country);
console.log(continent);
console.log(population);

let isIsland = true;
isIsland = "Nigeria";
let language;
console.log(typeof isIsland);
console.log(typeof population);
console.log(typeof country);
console.log(typeof language);

language = "Igbo";
console.log(population / 2);
population++;
console.log(population);
console.log(population > 6);
console.log(population < 33);
*/

/*let description1 =
  country +
  " is in " +
  continent +
  " , and its " +
  population +
  " million people speak" +
  " language";*/

/*let description1 = `${country} is in ${continent}, and its ${population} million people speak ${language}`;
console.log(description1);

if (population > 33) {
  console.log(
    `${country}'s population is ${population - 33} million above average`
  );
} else {
  console.log(
    `${country}'s population is ${population - 33} million below average`
  );
}
*/

/*console.log("9" - "5");
console.log("19" - "13" + "17");
console.log("19" - "13" + 17);
console.log("123" < 57);
console.log(5 + 6 + "4" + 9 - 4 - 2);
*/

//EQUALITY OPERATORS
/*const numNeighbours = Number(
  prompt("How many neighbour countries does your country have?")
);
console.log(numNeighbours);
if (numNeighbours === 1) {
  console.log("Only one border!");
} else if (numNeighbours > 1) {
  console.log("More than one border!");
} else {
  console.log("No borders!");
}*/

// LOGICAL OPERATORS
/*const speaksEnglish = true;
const anIsland = true;
const country = "Nigeria";
const population = 350;

if (speaksEnglish && population < 50 && !anIsland) {
  console.log(`You should live in ${country}`);
} else {
  console.log(`${country} does not meet your criteria`);
}*/

//SWITCH STATEMENT
/*const language = "hindi";

switch (language) {
  case "chinese":
  case "mandarin":
    console.log("MOST number of native speakers");
    break;
  case "spanish":
    console.log("2nd place in number of native speakers");
    break;
  case "english":
    console.log("3rd place");
    break;
  case "hindi":
    console.log("Number 4");
    break;
  case "arabic":
    console.log("5th most spoken language");
    break;
  default:
    console.log("Great languages too :D");
}*/

// TERNARY OPERATOR
/*const population = 350;
population >= 33
  ? console.log("Nigeria's population is above average.")
  : console.log("Nigeria's population is below average");
*/

// FUNCTIONS
/*
function describeCountry(country, population, capitalCity) {
  const countryPop = `${country} has ${population} million people and its capital city is ${capitalCity}`;
  return countryPop;
}
const nigeriaConsole = describeCountry("Nigeria", 350, "Abuja");

const algeriaConsole = describeCountry("Algeria", 50, "Coan");

const egyptConsole = describeCountry("Egypt", 59, "Cairo");

console.log(nigeriaConsole);
console.log(algeriaConsole);
console.log(egyptConsole);
*/

// FUNCTION DECLARATIONS AND EXPRESSIONS
/*
function percentageOfWorld1(population) {
  return (population / 7900) * 100;
}

const forNigeria = percentageOfWorld1(350);
const forAlgeria = percentageOfWorld1(50);
const forLiberia = percentageOfWorld1(35);

console.log(forNigeria);
console.log(forAlgeria);
console.log(forLiberia);
*/

/*
const percentageOfWorld2 = function (population) {
  return (population / 7900) * 100;
};
const forNigeria = percentageOfWorld2(350);
const forAlgeria = percentageOfWorld2(30);
const forLiberia = percentageOfWorld2(35);

console.log(forAlgeria);
console.log(forLiberia);
console.log(forNigeria);
*/

// ARROW FUNCTIONS
/*
const percentageOfWorld3 = (population) => (population / 7900) * 100;

const theThirdPop = percentageOfWorld3(450);
console.log(theThirdPop);
*/

// FUNCTIONS CALLING OTHER FUNCTIONS
/*
function describePopulation(country, population) {
  const thePercentage = percentageOfWorld1(population);
  const theDescription = `${country} has about ${population} million people, which is about ${thePercentage}% of the world.`;
  // console.log(theDescription);
  return theDescription;
}

console.log(describePopulation("Nigeria", 350));
console.log(describePopulation("Algeria", 300));
console.log(describePopulation("Tunisia", 233));
*/

// INTRODUCTION TO ARRAYS
/*
const population = [250, 300, 500, 800];
console.log(population.length === 4);
const percentages = [
  percentageOfWorld1(population[0]),
  percentageOfWorld1(population[1]),
  percentageOfWorld1(population[2]),
  percentageOfWorld1(population[population.length - 1]),
];

console.log(percentages);
*/

// BASIC ARRAY OPERATIONS (METHODS)
/*
const neighbours = ["Egypt", "Ghana", "Togo", "Liberia"];
neighbours.push("Utopia");
neighbours.pop();

if (!neighbours.includes("Germany")) {
  console.log(`Probably not a central European Country :D`);
} else {
  console.log(`Probably a central European Country :D`);
}

// const newCountry = (neighbours[neighbours.length - 2] = "Republic of Nigeria");
neighbours[neighbours.indexOf("Togo")] = "Republic of Nigeria";
console.log(neighbours);
*/

// INTRODUCTION TO OBJECTS
/*
const myCountry = {
  country: "Nigeria",
  capital: "Abuja",
  language: "Igbo",
  population: 350,
  neighbours: ["Egypt", "Ghana", "Algeria", "Liberia"],

  describe: function () {
    return `${this.country} has ${this.population} million ${this.language} speaking people, ${this.neighbours.length} neighbouring countries and a capital called ${this.capital}`;
  },

  checkIsland: function () {
    this.isIsland = this.neighbours.length === 0 ? true : false;
  },
};

console.log(myCountry.describe());
myCountry.checkIsland();
console.log(myCountry);

// DOT VS BRACKET NOTATION
console.log(
  `${myCountry.country} has ${myCountry.population} million ${myCountry.language} speaking people, ${myCountry.neighbours.length} neighbouring countries and a capital called ${myCountry.capital}`
);

myCountry.population += 2;
console.log(myCountry.population);

myCountry.population -= 2;
console.log(myCountry.population);
// OBJECT METHODS
*/

//THE ITERATION FOR LOOP
/*
for (let voting = 1; voting <= 50; voting++) {
  console.log(`Voter number ${voting} is currently voting`);
}
*/

// LOOPING ARRAYS, BREAKING AND CONTINUING
/*
const population = [250, 300, 500, 800];
console.log(population.length === 4);
const percentages = [
  percentageOfWorld1(population[0]),
  percentageOfWorld1(population[1]),
  percentageOfWorld1(population[2]),
  percentageOfWorld1(population[population.length - 1]),
];
console.log(percentages);

const percentages2 = [];

function percentageOfWorld1(population) {
  return (population / 7900) * 100;
}

for (let p = 0; p < population.length; p++) {
  // percentages2.push((population[p] / 7900) * 100);
  const percc = percentageOfWorld1(population[p]);
  percentages2.push(percc);
}

console.log(percentages2);
*/

//LOOPING BACKWARDS AND LOOPS IN LOOPS
/*
const listOfNeighbours = [
  ['Canada', 'Mexico'],
  ['Spain'],
  ['Norway', 'Sweden', 'Russia'],
];

for (let i = 0; i < listOfNeighbours.length; i++)
  for (let y = 0; y < listOfNeighbours[i].length; y++)
    console.log(`Neighbour: ${listOfNeighbours[i][y]}`);

  */

// THE WHILE LOOP
/*
const years = [1991, 2007, 1969, 2020];
const ages = [];
let i = 0;
while (i < years.length) {
  const ageCal = 2023 - years[i];
  ages.push(ageCal);
  i++;
  console.log(ageCal);
}
*/
