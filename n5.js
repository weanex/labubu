// n2
async function runSequential() {
    console.log('start');
    await readConfigPromise('myConfig');
    await doQueryPromise('select * from cities');
    await httpGetPromise('http://google.com');
    await readFilePromise('README.md');
    console.log('It is done!');
    console.log('end');
}
runSequential();

//n3
async function runSequential() {
    console.log('start');
    await readConfigPromise('myConfig');
    await doQueryPromise('select * from cities');
    await httpGetPromise('http://google.com');
    await readFilePromise('README.md');
    console.log('It is done!');
    console.log('end');
}
runSequential();

//n4
async function runDelayedSum(initial, fixed, maxCalls) {
    let current = initial;
    for (let i = 0; i < maxCalls; i++) {
        await new Promise(resolve => setTimeout(resolve, 2000));
        const newSum = current + fixed;
        console.log(`Итерация ${i+1}: ${current} + ${fixed} = ${newSum}`);
        current = newSum;
    }
    return current;
}

console.log('=== async/await успешно ===');
runDelayedSum(5, 3, 5).then(result => console.log(`Финальная сумма: ${result}`));