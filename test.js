function doAsyncWork(callback, shouldError) {
  setTimeout(() => {
    if (shouldError) {
      const error = new Error("Async error!");
      callback(error);  // Pass error as first argument
    } else {
      callback(null, "Success!");  // No error, pass null first, then result
    }
  }, 1000);
}

// Case 2: Without an error
// doAsyncWork((err, result) => {
//   if (err) {
//     console.log("Caught async error:", err.message);
//     return;
//   }
//   console.log("Result:", result);
// }, false);

// setTimeout(() => {
//   console.log("code after the error handling");
// }, 2000);


console.log('this is line from root level code');

setTimeout(()=>{
  console.log('2 macrotask');
},1000);

Promise.resolve().then(()=>{
  console.log('3 microtask');
});

console.log('4');
