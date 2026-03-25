function delayedSum(initialArg, fixedArg, maxCalls = 5) {
    let currentSum = initialArg;
    let callCount = 0;

    return new Promise((resolve, reject) => {
        
        if (typeof initialArg !== 'number' || typeof fixedArg !== 'number') {
            reject(new Error('Аргументы должны быть числами'));
            return;
        }

        const interval = setInterval(() => {
            if (callCount >= maxCalls) {
                clearInterval(interval);
                resolve(currentSum);
                return;
            }

            const newSum = currentSum + fixedArg;
            console.log(`Итерация ${callCount + 1}: ${currentSum} + ${fixedArg} = ${newSum}`);
            currentSum = newSum;
            callCount++;
        }, 2000);
    });
}


console.log(' Успех ');
delayedSum(5, 3, 5)
    .then(result => console.log(`Финальная сумма: ${result}`))
    .catch(err => console.error(err.message));


console.log('\n Ошибка');
delayedSum('abc', 3, 5)
    .then(result => console.log(`Финальная сумма: ${result}`))
    .catch(err => console.error(err.message));