const readline = require('readline');
const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});

let name = "Marwane";
rl.question("Enter name : ",(userInput)=>{
    if(userInput.trim() == name){
        rl.close();
    }else{
        rl.setPrompt("Please try enter again another name : ");
        rl.prompt();
        rl.on('line',(userInput)=>{
            if(userInput.trim() == name){
                rl.close();
            }else{
                rl.setPrompt(`your answer of ${userInput.trim()} is not correct , please try again : `);
                rl.prompt();
            }
        })
    }
});

