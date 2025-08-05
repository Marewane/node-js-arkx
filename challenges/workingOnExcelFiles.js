const xlsx = require("xlsx");
const readline = require('readline');



function takeBonusInNewFile(path,outputPath){
    try {
        const workbook = xlsx.readFile(path);
        const sheets = workbook.SheetNames;
        const sheet = workbook.Sheets[sheets[0]];

        let data = xlsx.utils.sheet_to_json(sheet);

        data = data.map(row => ({
            ...row,
            BonusPercentage: row.AnnualSalary > 100000 
                ? "10%" 
                : (row.AnnualSalary >= 50000 && row.AnnualSalary <= 100000 
                    ? "7%" 
                    : "5%"),
            BonusAmount: row.AnnualSalary > 100000 
                ? (10 / 100) * row.AnnualSalary 
                : (row.AnnualSalary >= 50000 && row.AnnualSalary <= 100000 
                    ? (7 / 100) * row.AnnualSalary 
                    : (5 / 100) * row.AnnualSalary)
        }));

        let newWorkSheet = xlsx.utils.json_to_sheet(data);

        // Fix here: use sheet name, not object
        workbook.Sheets[sheets[0]] = newWorkSheet;

        xlsx.writeFile(workbook, outputPath);
    } catch (error) {
        console.error('error during take bonus ',error.message);
    }
}
function readExcelFile(path){
    try {
        const workbook = xlsx.readFile(path);
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const data = xlsx.utils.sheet_to_json(sheet);
        console.log(data);
    } catch (error) {
        console.error('error during reading file ',error.message);
    }
}
function deleteTwoColumns(path){
    try {
        const workbook = xlsx.readFile(path);
        const sheets = workbook.SheetNames;
        const sheet = workbook.Sheets[sheets[0]];

        let data = xlsx.utils.sheet_to_json(sheet);

        data = data.map(row => {
            delete row.BonusAmount;
            delete row.BonusPercentage;
            return row;
        });

        let newWorkSheet = xlsx.utils.json_to_sheet(data);

        // Fix here: use sheet name, not object
        workbook.Sheets[sheets[0]] = newWorkSheet;

        xlsx.writeFile(workbook, path);
    } catch (error) {
        console.error('error during delete two columns ',error.message);
    }
}




let rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});

rl.question("please enter file path you want : ",(path)=>{
    rl.question("which function you want to implement : ",(functionName)=>{
        switch(functionName){
            case "takeBonusInNewFile":
                rl.question("please give the output file path : ",(outputPath)=>{
                    takeBonusInNewFile(path,outputPath);
                    rl.close();
                });
                break;
            case "readExcelFile":
                readExcelFile(path);
                rl.close();
                break;
            case "deleteTwoColumns":
                rl.close();
                deleteTwoColumns(path);
        }
    })
})



// Call functions
// deleteTwoColumns('../employee_data_.xlsx');
// takeBonusInNewFile('../employee_data_.xlsx','../employee_data_with_bonus.xlsx');
// readExcelFile('../employee_data_with_bonus.xlsx');







