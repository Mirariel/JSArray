const numbers = [0, 4, 8, 3, -4, -7, 10, -9, 2, 5, -5];

function isNotNull(num) {
  return num !== 0;
}

const notNullNumbs = numbers.filter(isNotNull);
console.log("notNullNumbs :>> ", notNullNumbs);

const numbers2 = [99, 5, 0, 9, 30];

const divisionFunc = function (num) {
  return num / 100;
};

const divisionNumbers = numbers2.map(divisionFunc);

console.log("divisionNumbers :>> ", divisionNumbers);

const cubNumb = numbers.map((n) => {
  return n ** 3;
});
console.log("cubNumb :>> ", cubNumb);

function toCube(el, index) {
  console.log(`elem[${index}]=${el ** 3}`);
}

const cubNumb2 = numbers.forEach(toCube);
const numIndex = numbers.findIndex((n) => {
  return n ** 2 == 100;
});

console.log("numIndex:>> ", numIndex);

if (numIndex !== -1) {
  numbers.splice(numIndex, 1);
  console.log("numbers :>> ", numbers);
} else {
  console.log("Данного числа для видалення не знайдено");
}

const numb = numbers2.find((n) => {
  return n > 50;
});

if (numb === undefined) {
  console.log("Такого числа немає");
} else {
  console.log("numb :>> ", numb);
}
