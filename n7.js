function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function interview(candidate) {
    const [name, task1Prep, task1Defense, task2Prep, task2Defense] = candidate;

    // 1
    console.log(`${name} started the 1 task.`);
    await delay(task1Prep * 100); 
    console.log(`${name} moved on to the defense of the 1 task.`);
    await delay(task1Defense * 100);
    console.log(`${name} completed the 1 task.`);

    
    console.log(`${name} is resting.`);
    await delay(500); 

    //  2
    console.log(`${name} started the 2 task.`);
    await delay(task2Prep * 100);
    console.log(`${name} moved on to the defense of the 2 task.`);
    await delay(task2Defense * 100);
    console.log(`${name} completed the 2 task.`);
}

async function interviews(candidates) {
    
    const promises = candidates.map(candidate => interview(candidate));
    await Promise.all(promises);
}

// пример
const candidates = [
    ['Artem', 5, 2, 7, 2],
    ['Danil', 3, 4, 5, 1],
    ['Sophia', 4, 2, 5, 1]
];

interviews(candidates);