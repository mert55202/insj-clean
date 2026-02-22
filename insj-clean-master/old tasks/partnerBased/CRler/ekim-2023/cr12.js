const numbers = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
    7: 0,
    8: 0,
    9: 0,
    10: 0
};
let random = 0;
let count = 10000;
for (let index = 0; index < count; index++) {
    random = Number(Math.floor(Math.random() * 10) + 1);
    numbers[random] = numbers[random] + 1;
}

numbers;

let per = {
    1: (numbers[1] / count) * 100,
    2: (numbers[2] / count) * 100,
    3: (numbers[3] / count) * 100,
    4: (numbers[4] / count) * 100,
    5: (numbers[5] / count) * 100,
    6: (numbers[6] / count) * 100,
    7: (numbers[7] / count) * 100,
    8: (numbers[8] / count) * 100,
    9: (numbers[9] / count) * 100,
    10: (numbers[10] / count) * 100,
};

per;