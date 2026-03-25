let promise = new Promise(function(resolve, reject) {
    resolve(1);
    setTimeout(() => resolve(2), 1000);
});
promise.then(console.log);
// Выводится 1, тк промис может быть изменён (resolve/reject) только один раз.