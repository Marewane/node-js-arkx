function step1(callback) {
  setTimeout(() => {
    callback(null, "result1");
  }, 500);
}

function step2(input, callback) {
  setTimeout(() => {
    callback(null, input + " -> result2");
  }, 500);
}

function step3(input, callback) {
  setTimeout(() => {
    callback(null, input + " -> result3");
  }, 500);
}

// Nested callbacks: callback hell
step1((err1, res1) => {
if (err1) {
    console.log("Error in step1:", err1);
    return;
  }
  step2(res1, (err2, res2) => {
        if (err2) {
        console.log("Error in step2:", err2);
        return;
        }
        step3(res2, (err3, res3) => {
            if (err3) {
                console.log("Error in step3:", err3);
                return;
            }
            console.log("Final result:", res3);
        });
  });
});
