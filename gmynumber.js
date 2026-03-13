'use strict';

const btnCheck = document.querySelector('.check');
const number = document.querySelector('.number');
// const message = document.querySelector('.message');
// const guess = document.querySelector('.guess');
let randomNum = Math.trunc(Math.random() * 20) + 1;
const mainscore = document.querySelector('.score');
const highScore = document.querySelector('.highscore');
const btnAgain = document.querySelector('.again');
const wholeBody = document.querySelector('body');

console.log(mainscore);

let score = 20;
let bigScore = 0;

// console.log(typeof score, mainscore);

console.log(randomNum);

const displayMessage = function (imessage) {
  document.querySelector('.message').textContent = imessage;
};

btnCheck.addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);

  if (guess === randomNum) {
    displayMessage('Correct Number😁');
    number.textContent = guess;
    // bigScore = score;
    // highScore.textContent = score;
    number.style.width = '25rem';
    wholeBody.style.backgroundColor = 'green';

    if (score > bigScore) {
      bigScore = score;
      highScore.textContent = bigScore;
    }
  } else if (guess !== randomNum) {
    if (score > 1) {
      displayMessage(guess > randomNum ? 'Too high! 😑' : 'Too Low! 😑');
      score--;
      mainscore.textContent = score;
    } else {
      displayMessage('You fuckin loser! 💀');
      mainscore.textContent = 0;
    }
  }
});

btnAgain.addEventListener('click', function () {
  number.textContent = '?';
  score = 20;
  mainscore.textContent = score;
  wholeBody.style.backgroundColor = '#222';
  // make bigScore 0
  document.querySelector('.guess').value = '';
  displayMessage('Start Guessing...');
  randomNum = Math.trunc(Math.random() * 20) + 1;
  number.style.width = '15rem';
  console.log(randomNum);
});

const newArr = [2, 3, 4, 5];
