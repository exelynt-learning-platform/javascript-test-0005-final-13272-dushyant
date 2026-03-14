const rows = 5;
let currentNumber = 1;

for (let i = 1; i <= rows; i++) {
    let rowOutput = "";
    
    for (let j = 1; j <= i; j++) {
        rowOutput += currentNumber + " ";
        currentNumber++;
    }
    
    // Print the row and remove the trailing space for perfect formatting
    console.log(rowOutput.trimEnd());
}
