const events = require('events');


let eventEmetter = new events.EventEmitter();

let callback = (data)=>{
    console.log(`Welcome ${data}`);
    
}

eventEmetter.on('celebration',callback);
eventEmetter.emit('celebration','Marwane Laamiri'); // this Marwane Laamiri will be passed into callback parameter



// inputs and outputs 

process.stdin.on('data',(data)=>{
    console.log(data.toString());
    if(data.toString().trim() == 'stop'){ // remove newline
        process.stdin.pause();
        // process.exit(0);
    }
})

























