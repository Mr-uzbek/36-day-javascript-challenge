// =====================================================
// Day 01 · JavaScript Fundamentals – Part 1
// Values, variables, data types, operators, strings
// =====================================================

// ===== Values and Variables =====
// A variable is a named box that stores a value.
// Naming rules: camelCase, can't start with a number,
// no reserved words (new, function, ...), only letters, digits, $ and _
const greeting = 'Hello';
const pi = 3.14;
console.log(greeting, pi);

// ===== let, const and var =====
// const → can't be reassigned (default choice)
// let   → use when the value will change later
// var   → old way (function-scoped) — avoid it
let currentAge = 25;
currentAge = 26; // ✅ let can be reassigned

const birthYear = 2000;
// birthYear = 2001; // ❌ TypeError: Assignment to constant variable.
// const job;        // ❌ SyntaxError: const needs a value right away

var oldStyle = 'works, but use let/const instead';
console.log(currentAge, birthYear, oldStyle);

// ===== Data Types =====
// 7 primitive types: number, string, boolean, undefined, null, symbol, bigint
// Everything else is an object (arrays and functions too)
const firstName = 'Ali';
console.log(firstName, typeof firstName); // string

const age = 26;
console.log(age, typeof age); // number

const isStudent = true;
console.log(isStudent, typeof isStudent); // boolean

let undefinedVariable; // declared but no value yet
console.log(undefinedVariable, typeof undefinedVariable); // undefined

const nullVariable = null;
console.log(nullVariable, typeof nullVariable); // object ← famous JS bug, null is a primitive

const symbolVariable = Symbol('symbol');
console.log(symbolVariable, typeof symbolVariable); // symbol

const bigIntVariable = 1234567890123456789012345678901234567890n;
console.log(bigIntVariable, typeof bigIntVariable); // bigint

// Not primitives:
const hobbies = ['reading', 'traveling', 'coding'];
console.log(hobbies, typeof hobbies); // object (arrays are objects)

const person = { name: 'Ali', age: 26 };
console.log(person, typeof person); // object

const functionVariable = function () {
  return 'Hello';
};
console.log(functionVariable, typeof functionVariable); // function

// Dynamic typing: the type belongs to the value, not to the variable
let javascriptIsFun = true;
console.log(typeof javascriptIsFun); // boolean
javascriptIsFun = 'YES!';
console.log(typeof javascriptIsFun); // string

// ===== Basic Operators =====
// Math operators: + - * / ** %
const now = 2026;
const ageAli = now - 2000;
const ageVali = now - 2010;
console.log(ageAli, ageVali); // 26 16
console.log(ageAli * 2, ageAli / 10, 2 ** 3); // 52 2.6 8
console.log(10 % 3); // 1 → remainder

// + also joins strings
const lastName = 'Karimov';
console.log(firstName + ' ' + lastName); // Ali Karimov

// Assignment operators: = += -= *= /= ++ --
let x = 10 + 5; // 15
x += 10; // x = x + 10 → 25
x *= 4; // x = x * 4 → 100
x++; // 101
x--; // 100
x--; // 99
console.log(x); // 99

// Comparison operators: > < >= <= → always give a boolean
console.log(ageAli > ageVali); // true
console.log(ageVali >= 18); // false
const isFullAge = ageVali >= 18;
console.log(isFullAge); // false

// ===== Operator Precedence =====
// Order: ( ) → ** → * / % → + - → > < >= <= → =
// Math runs left → right, assignment runs right → left
console.log(now - 2000 > now - 2010); // math first, then comparison → true

let a, b;
a = b = 25 - 10 - 5; // b = 10 first, then a = b
console.log(a, b); // 10 10

const averageAge = (ageAli + ageVali) / 2; // ( ) runs before /
console.log(averageAge); // 21

console.log(2 + 3 * 2 ** 2); // 2 ** 2 = 4 → 3 * 4 = 12 → 2 + 12 = 14

// ===== CHALLENGE #1 =====
// BMI = mass / height ** 2  (mass in kg, height in meters)

// Test data 1: Mark 78 kg, 1.69 m · John 92 kg, 1.95 m
let massMark = 78;
let heightMark = 1.69;
let massJohn = 92;
let heightJohn = 1.95;

let BMIMark = massMark / heightMark ** 2;
let BMIJohn = massJohn / heightJohn ** 2;
let markHigherBMI = BMIMark > BMIJohn; // BONUS
console.log(BMIMark, BMIJohn, markHigherBMI); // 27.3… 24.2… true

// Test data 2: Mark 95 kg, 1.88 m · John 85 kg, 1.76 m
massMark = 95;
heightMark = 1.88;
massJohn = 85;
heightJohn = 1.76;

BMIMark = massMark / heightMark ** 2;
BMIJohn = massJohn / heightJohn ** 2;
markHigherBMI = BMIMark > BMIJohn;
console.log(BMIMark, BMIJohn, markHigherBMI); // 26.9… 27.4… false

// ===== Strings and Template Literals =====
const job = 'programmer';

// Old way: joining with +
const aliOld = "I'm " + firstName + ', a ' + ageAli + ' year old ' + job + '!';
console.log(aliOld);

// New way: backticks + ${expression}
const aliNew = `I'm ${firstName}, a ${now - 2000} year old ${job}!`;
console.log(aliNew);

// Multi-line string — just press Enter inside backticks
console.log(`String
with
multiple
lines`);

// ===== Exercise (Notion) =====
// country, continent, language don't change → const
// population changes over time → let
const country = 'Uzbekistan';
const continent = 'Asia';
let population = 37000000;
const language = 'Uzbek';

console.log(country, continent, population, language);
console.log(
  `${country} is in ${continent}, and its ${population} people speak ${language}.`,
);
