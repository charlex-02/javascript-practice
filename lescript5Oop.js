'use strict';

// In OOP, there is a convention that constructor functions always start with a capital letter

// and infact, other built-in constructors like arrays or map follow that convention too

/*
const Person = function (firstName, birthYear) {
  // Instance properties, because these properties would be available on all the instances created through the constructor function

  this.firstName = firstName;
  this.birthYear = birthYear;

  // creating a function and assigning it to a property

  // !! Never create a method inside of a constructor function
  // this.calcAge = function () {
  //   console.log(2030 - this.birthYear);
  // };
  // this.calcAge();
};

const uche = new Person('Uche', 2002);
console.log(uche);

const esther = new Person('Esther', 2002);
const tochi = new Person('Tochi', 2005);
console.log(esther, tochi);

console.log(tochi instanceof Person);

Person.hey = function () {
  console.log(`Hey there 👋🏾`);
  console.log(this);
};

Person.hey();

// Prototype
console.log(Person.prototype);
Person.prototype.calcAge = function () {
  console.log(2030 - this.birthYear);
};

tochi.calcAge();

const Car = function (color, brand) {
  this.color = color;
  this.brand = brand;
};

const toyota = new Car('Red', 'Toyota');
const lexus = new Car('Black', 'Lexus');
const lamborghini = new Car('Green', 'Lamborghini');

Car.prototype.makeSentence = function () {
  const message = `This is a ${this.color} ${this.brand}`;
  console.log(message);
};

lamborghini.makeSentence();
lexus.makeSentence();
// console.log(lamborghini);
*/

// console.log(lexus.__proto__ === Car.prototype);
// console.log(lamborghini.__proto__);

// console.log(Car.prototype.isPrototypeOf(lamborghini));

// Setting properties on the prototype
// Car.prototype.generalName = 'cars';
// console.log(lamborghini.generalName, lexus);

// console.log(lamborghini.hasOwnProperty('color'));
// console.log(lamborghini.hasOwnProperty('cars'));
// console.log(Car.prototype);

// Prototypal inheritance on built-in objects
// console.log(lexus.__proto__);
// console.log(lexus.__proto__.__proto__);
// console.log(lexus.__proto__.__proto__.__proto__);

// console.dir(Car.prototype);

// const arr = [3, 3, 4, 5, 5, 7, 6, 6, 8, 8, 21, 21]; // new Array === []
// console.log(arr.__proto__);
// console.log(arr.__proto__ === Array.prototype);

// console.log(arr.__proto__.__proto__);

// Array.prototype.unique = function () {
//   return [...new Set(this)];
// };

// console.log(arr.unique());

// const h1 = document.querySelector('h1');

// ES6 Classes

// class declaration
// class PersonCl {}

// class expression
// const PersonCl = class {
//   // Add a constructor method (It is a method of this class)
//   constructor(fullName, birthYear) {
//     this.fullName = fullName;
//     this.birthYear = birthYear;
//   }

//   // Methods would be added to .prototype property
//   calcAge() {
//     console.log(2024 - this.birthYear);
//   }

//   greet() {
//     console.log(`hey ${this.firstName}`);
//   }

//   get age() {
//     return 2025 - this.birthYear;
//   }

//   set fullName(name) {
//     console.log(name);

//     // The underscore is a convention that creates a new  property on the this keyword, and this is done when we are trying to set a property that already exists.

//     if (name.includes(' ')) this._fullName = name;
//     else {
//       alert(`${name} is not a fullname`);
//     }
//   }

//   get fullname() {
//     return this._fullName;
//   }
// };
// // console.dir(PersonCl);

// const uc = new PersonCl('Uchechukwu Obani', 2002);
// console.log(uc);
// uc.calcAge();
// console.log(uc.age);

// const vicky = new PersonCl('Victory Chigozie', 2003);

// Setters and Getters
/*
const account = {
  owner: 'Tochi',
  movements: [34000, 48000, 49000, 91000, 47000],

  get latest() {
    // const [lastMov] = this.movements.slice(-1);
    return this.movements.slice(-1).pop();
    // const lastMov = this.movements.pop();
  },

  // Any setter method needs to have at LEAST ONE parameter
  set latest(mov) {
    this.movements.push(mov);
  },
};
*/
// console.log(account.latest);

// account.latest = 200900;
// console.log(account.movements);

/*
const PersonCl = class {
  constructor(fullName, birthYear) {
    this.fullName = fullName;
    this.birthYear = birthYear;
  }

  // Instance methods are methods that are available on the prototype property, therefore making it available for all instances to inherit the method(s)
  // *** INSTANCE METHODS
  calcAge() {
    console.log(2025 - this.birthYear);
  }

  greet() {
    console.log(`Hey ${this.firstName}`);
  }

  get age() {
    return 2025 - this.birthYear;
  }

  set fullName(name) {
    console.log(name);

    // The underscore is a convention that creates a new  property on the this keyword, and this is done when we are trying to set a property that already exists. When we add an underscore, we are creating a new variable.

    if (name.includes(' ')) this._fullName = name;
    else {
      alert(`${name} is not a fullname`);
    }
  }

  get fullName() {
    return this._fullName;
  }

  // Static methods are methods that are available only on the constructor, therefore making it inaccessible to any instances and only accessible to the contructor.

  // *** STATIC METHODS
  static hey() {
    console.log(`Hey there 👋🏾`);
    console.log(this);
  }

  static goodDay() {
    console.log(`Good-day sir 🙂`);
  }
};
*/

// PersonCl.goodDay();

// const charles = new PersonCl('MacCharles Obani', 2002);
// charles.calcAge();
// charles.greet();
// console.log(charles);
// console.log(charles.age);

// const nze = new PersonCl('Nzechukwu Prince', 2001);

// PersonCl.hey();

/*
const PersonProto = {
  calcAge() {
    console.log(2025 - this.birthYear);
  },

  init(name, birthYear) {
    this.name = name;
    this.birthYear = birthYear;
    console.log(name, birthYear);
  },
};



const chuks = Object.create(PersonProto);
console.log(chuks);
chuks.name = 'Chidiebere';
chuks.birthYear = 2001;
chuks.calcAge();

console.log(chuks.__proto__);

const nkechi = Object.create(PersonProto);
nkechi.init('Nkechukwu', 2003);
nkechi.calcAge();

// console.log(nkechi.__proto__.__proto__ === Object.prototype);
*/

const Person = function (firstName, birthYear) {
  this.firstName = firstName;
  this.birthYear = birthYear;
};

Person.prototype.calcAge = function () {
  console.log(2030 - this.birthYear);
};

const Student = function (firstName, birthYear, course) {
  Person.call(this, firstName, birthYear);

  this.course = course;
};

Student.prototype.introduce = function () {
  console.log(`My name is ${this.firstName} and I study ${this.course}`);
};

Student.prototype = Object.create(Person.prototype);

const uche = new Student('Uche', 2002, 'Computer Science');
// uche.introduce();
uche.calcAge();

const PersonProto = {
  calcAge() {
    console.log(2025 - this.birthYear);
  },

  init(firstName, birthYear) {
    this.firstName = firstName;
    this.birthYear = birthYear;
  },
};

const bobo = Object.create(PersonProto);
bobo.init('BOBO', 2002);
bobo.calcAge();
console.log(bobo);

