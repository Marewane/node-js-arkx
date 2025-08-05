// day 12 in arkx bootcamp

const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let contacts = [];



function addContact(){
    rl.question('Please enter your name : ',(userName)=>{
        rl.question('Please enter your phone : ',(phoneInput)=>{
            contacts.push({name:userName.trim(),phone:phoneInput.trim()});
            menu();
        })
    })
}

function showContacts(){
    if(contacts.length == 0){
        console.log('No Contact Found');
        menu();
    }else{
        contacts.forEach((contact,index)=>{
            console.log(`${index+1}. ${contact.name} ${contact.phone}`);
        });
        menu();
    }
}

function searchContact(){
    rl.question('please enter name of contact you search for : ',(nameInput)=>{
        let searchedContacts = contacts.filter((contact)=> contact.name == nameInput.trim());
        if(searchedContacts.length == 0){
            console.log("This contact not Found");
            menu();
        }else{
            searchedContacts.forEach((contact,index)=>{
                console.log(`${index + 1} ${contact.name} ${contact.phone}`);
                menu();
            })
        }
    })
}

function handleMenu(choice){
    switch(choice.trim()){
        case '1':
            addContact();
            break;
        case '2':
            showContacts();
            break;
        case '3':
            searchContact();
            break;
        case '4':
            rl.close();
            break;
        default:
            console.log('sory but you have to enter number between 1 and 4');
            break;
    }
}

function menu(){
    console.log(`
--- Contact List ---
1.Add Contact
2.show Contacts
3. search for a contact
4. Exit
`);
    rl.question('choose from list : ',handleMenu);
}

menu();
