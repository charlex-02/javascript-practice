'use strict';

// const uche = [
//   'Uchechukwu',
//   'Obani',
//   2025 - 2002,
//   'teacher',
//   ['Amanda', 'Mharv', 'Naz'],
//   true,
// ];

// console.log(uche);

// Looping backwards
// for (let i = uche.length - 1; i >= 0; i--) {
//   console.log(uche[i]);
// }

// // Loops in loops
// for (let exercise = 1; exercise < 6; exercise++) {
//   console.log(`-----------This is exercise ${exercise}`);

//   for (let rep = 1; rep < 4; rep++) {
//     console.log(`This is rep ${rep} for exercise ${exercise}`);
//   }
// }

// for (let rep = 1; rep <= 10; rep++) {
//   console.log(`Lifting weights repetition ${rep}`);
// }

// let rep = 1;
// while (rep <= 10) {
//   // console.log(`Coding app ${rep}`);
//   rep++;
// }

// let dice = Math.trunc(Math.random() * 6) + 1;

// while (dice !== 6) {
//   console.log(`You rolled a ${dice}`);
//   dice = Math.trunc(Math.random() * 6) + 1;
//   if (dice === 6) {
//     console.log(`The loop has ended...`);
//   }
// }

// Coding Challenge
// const bills = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];
// const tips = [];
// const totals = [];

// for (let i = 0; i < bills.length; i++) {
//   if (bills[i] >= 50 && bills[i] <= 300) {
//     tips.push(bills[i] * (15 / 100));
//   } else {
//     tips.push(bills[i] * (20 / 100));
//   }
// }

// const calcTip = function () {
//   for (let i = 0; i < bills.length; i++) {
//     totals.push(bills[i] + tips[i]);
//   }
// };

// calcTip();

// console.log(tips);
// console.log(totals);

// const calcAverage = function (arr) {
//   const sum = arr.reduce((acc, curValue) => {
//     return acc + curValue;
//   }, 0);

//   return sum / arr.length;
// };

// const totalsAverage = calcAverage(totals);
// const tipsAverage = calcAverage(tips);
// console.log(tipsAverage);
// console.log(totalsAverage);

// Problem
// We work for a company building a smart home thermometer. Our most recent task is this: "Given an array of temperatures of one day, calculate the temperature amplitude. Keep in mind that sometimes there might be a sensor error."

const temperatures = [3, -2, -6, -1, 'error', 9, 13, 17, 15, 14, 9, 5];

////// 1. Understanding the problem

// - What is temperature amplitude Answer: The difference between the highest temperature and lowest temperature in the array

// - How to compute the max and min temperatures?

// - What is a sensor error? And what do we do?

////// 2. Breaking up into sub-problems

// - How to ignore errors

// - Find max value in temp array

// - Find min value in temp array

// - Substract min from max (amplitude) and return it

// const calcTempAmplitude = function (temps) {
//   let min = temps[0];
//   let max = temps[0];

//   for (let i = 1; i < temps.length; i++) {
//     if (typeof temps[i] !== 'number') continue;

//     if (temps[i] > max) max = temps[i];
//     if (temps[i] < min) min = temps[i];
//   }

//   return max - min;
// };

// console.log(calcTempAmplitude(temperatures));

// const calcAmpIi = function (arrOne, arrTwo) {
//   const mergedArr = arrOne.concat(arrTwo);

//   let max = mergedArr[0];
//   let min = mergedArr[0];

//   for (let i = 1; i < mergedArr.length; i++) {
//     if (mergedArr[i] > max) max = mergedArr[i];
//     if (mergedArr[i] < min) min = mergedArr[i];
//   }

//   console.log(max);
//   return max - min;
// };

// console.log(calcAmpIi([1, 2, 3, 4], [5, 6, 7, 8]));

const measureKelvin = function () {
  const measurement = {
    type: 'temp',
    unit: 'celsius',

    // C) FIX
    value: 19,
  };

  // B) FIND
  // console.log(measurement);
  console.table(measurement);

  // console.log(measurement.value);
  // console.warn(measurement.value);
  // console.error(measurement.value);

  const kelvin = measurement.value + 273;
  return kelvin;
};

// A) IDENTIFY
console.log(measureKelvin());

// Using a debugger
const calcTempAmplitude = function (temps) {
  let min = temps[0];
  let max = temps[0];

  for (let i = 1; i < temps.length; i++) {
    if (typeof temps[i] !== 'number') continue;

    if (temps[i] > max) max = temps[i];
    if (temps[i] < min) min = temps[i];
  }

  return max - min;
};

console.log(calcTempAmplitude(temperatures));

const calcAmpIi = function (arrOne, arrTwo) {
  const mergedArr = arrOne.concat(arrTwo);
  console.log(mergedArr);

  let max = 0;
  let min = 0;

  for (let i = 1; i < mergedArr.length; i++) {
    const curTemp = mergedArr[i];
    if (curTemp > max) max = curTemp;
    if (curTemp < min) min = curTemp;
  }

  console.log(max, min);
  return max - min;
};

const ampli = calcAmpIi([1, 2, 3, 4], [5, 6, 7, 8]);
console.log(ampli);
