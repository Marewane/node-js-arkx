const readline = require("readline");

const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});

function multiply(num1,num2){
    return num1*num2;
};

function divide(num1,num2){
    return num1/num2;
}
function add(num1,num2){
    return num1+num2;
};

function subtract(num1,num2){
    return num1-num2;
}

rl.question("Enter firstNumber number : ",(first)=>{
    rl.question("Enter second number : ",(second)=>{
        let firstNumber = Number(first) ;
        let secondNumber = Number(second) ;
        console.log(`add function result is ${add(firstNumber,secondNumber)}`);
        console.log(`subtract function result is ${subtract(firstNumber,secondNumber)}`);
        console.log(`multiply function result is ${multiply(firstNumber,secondNumber)}`);
        console.log(`divide function result is ${divide(firstNumber,secondNumber)}`);
        rl.close();
    })

});
