const numbers = [24, 15, 26, 33, 163, 52, 12];
let multi = 1;
let countAddition = 0;
let i;

for (i = 0; i < numbers.length; i += 2) {
  console.log("Елементи з парними індексами:>> ", numbers[i]);
}

for (i = 0; i < numbers.length; i++) {
  multi = multi * numbers[i];
}

console.log("Добуток чисел масиву:>> ", multi);

for (i = 0; i < numbers.length; i++) {
  if (numbers[i] >= 0) {
    countAddition++;
  }
}
console.log("Кількість додатніх елементів:>> ", countAddition);

console.log("-------------------------------------------------------");
i = 0;
countAddition = 0;
multi = 1;

while (i < numbers.length) {
  console.log("Елементи з парними індексами:>> ", numbers[i]);
  i += 2;
}

i = 0;

while (i < numbers.length) {
  multi = multi * numbers[i];
  i++;
}

console.log("Добуток чисел масиву:>> ", multi);

i = 0;

while (i < numbers.length) {
  if (numbers[i] >= 0) {
    countAddition++;
  }
  i++;
}

console.log("Кількість додатніх елементів:>> ", countAddition);

console.log("-------------------------------------------------------");

i = 0;
countAddition = 0;
multi = 1;

do {
  console.log("Елементи з парними індексами:>> ", numbers[i]);
  i += 2;
} while (i < numbers.length);

i = 0;

do {
  multi = multi * numbers[i];
  i++;
} while (i < numbers.length);

console.log("Добуток чисел масиву:>> ", multi);

i = 0;

do {
  if (numbers[i] >= 0) {
    countAddition++;
  }
  i++;
} while (i < numbers.length);

console.log("Кількість додатніх елементів:>> ", countAddition);
