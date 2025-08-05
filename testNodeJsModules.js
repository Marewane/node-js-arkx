// let process = require('process');
const os = require('os');
const util = require('util');





// console.log('process id ',process.pid);
// console.log('process versions ',process.versions);
// console.log("*".repeat(500));
// console.log('environement ',process.env);
// console.log(process.argv);
let [first,second] = process.argv.slice(2);
// console.log(`this is the first ${first} and this is the second ${second}`);

// setInterval(() => {
//   const mem = process.memoryUsage();
//   console.log(`heapUsed: ${(mem.heapUsed / 1024 / 1024).toFixed(2)} MB`);
// }, 1000);


// testing os module
// console.log(os.type()); // to return the computer’s operating system.
// console.log("this is for archeticture ",os.arch()) //to return the operating system CPU architecture.
// console.log("this is for network ",os.networkInterfaces()); // to return information about the network interfaces of the computer, such as IP and MAC address.
// console.log("home dir is ",os.homedir()); // to return the current user’s home directory.
// console.log("hostname is ",os.hostname()); // to return the hostname of the operating system. 
// console.log("uptime in seconds is ",os.uptime(),"s"); //  to return the system uptime, in seconds.



// testing util module
const date = new Date();
const earthDay = 'April 22, 2022';

console.log(util.types.isDate(date));
console.log(util.types.isDate(earthDay));





function main(name,callback){
    if(!name){
      callback(new Error('name is required'));
    }else{
      callback(null,name)
    }
}
console.log("#######################################################################");

let mainC = util.promisify(main);
mainC("Moorwane").then((name)=>{
  console.log(name);
}).catch((err)=>{
  console.log(err.message);
});
