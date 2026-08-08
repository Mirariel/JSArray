let numbers = [42, 24, 12, 25, 12, 94, 4];
console.log('numbers :>> ', numbers);

const x = numbers.shift();
const y = numbers.pop();

console.log('x :>> ', x);
console.log('y :>> ', y);

numbers.push(69);
numbers.unshift(22);

console.log('numbers :>> ', numbers);

let newNumbers1 = [...numbers];
let newNumbers2 = Array.from(numbers);
let newNumbers3 = numbers.slice();

console.log('newNumbers1 :>> ', newNumbers1);
console.log('newNumbers2 :>> ', newNumbers2);
console.log('newNumbers3 :>> ', newNumbers3);

let sliceNumbers = numbers.slice(0, 4);

console.log('sliceNumbers :>> ', sliceNumbers);