
function f1(x) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const result = x * x;
            console.log(`f1 дает значение ${result}, промежуточный результат ${result}`);
            resolve(result);
        }, 500);
    });
}

function f2(x) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const result = 2 * x;
            console.log(`f2 дает значение ${result}, промежуточный результат ${result}`);
            resolve(result);
        }, 500);
    });
}

function f3(x) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const result = -2;
            console.log(`f3 дает значение ${result}, промежуточный результат ${result}`);
            resolve(result);
        }, 500);
    });
}

//  функция для вычисления F(x) с n функциями
function computeF(x, functions) {
    let sum = 0;
    let promise = Promise.resolve();
    functions.forEach((fn, index) => {
        promise = promise.then((prevSum) => {
            return fn(x).then((val) => {
                const newSum = (index === 0 ? val : prevSum + val);
                console.log(`Промежуточный результат после f${index+1}: ${newSum}`);
                return newSum;
            });
        });
    });
    return promise;
}

// пример
console.log('n = 2 (x=3) ');
computeF(3, [f1, f2]).then((result) => console.log(`Ответ для F(x): ${result}`));

