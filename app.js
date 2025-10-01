// arraysAssignments.js
// ====================
// Arrays | JavaScript Assignments

// 1. Empty array using literal notation
let studentNamesLiteral = [];

// 2. Empty array using object notation
let studentNamesObject = new Array();

// 3. Strings array
let stringsArray = ["apple", "banana", "cherry"];

// 4. Numbers array
let numbersArray = [10, 20, 30, 40, 50];

// 5. Boolean array
let booleanArray = [true, false, true, false];

// 6. Mixed array
let mixedArray = ["Hello", 123, true, null];

// 7. Qualifications in Pakistan
let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
document.write("<h3>Qualifications in Pakistan:</h3>");
document.write("<ol>");
for (let i = 0; i < qualifications.length; i++) {
    document.write("<li>" + qualifications[i] + "</li>");
}
document.write("</ol>");

// 8. Student scores & percentages
let studentNames = ["Ali", "Sami", "Taha"];
let studentScores = [400, 350, 450];
let totalMarks = 500;

for (let i = 0; i < studentNames.length; i++) {
    let percentage = (studentScores[i] / totalMarks) * 100;
    document.write(studentNames[i] + " scored " + studentScores[i] +
        " out of " + totalMarks + " (" + percentage.toFixed(2) + "%)<br>");
}

// 9. Color names operations
let colors = ["Red", "Green", "Blue"];
document.write("<h3>Colors:</h3>" + colors.join(", ") + "<br>");

// a. Add color at beginning
// let colorToAddStart = prompt("Enter a color to add at the beginning:");
// colors.unshift(colorToAddStart);

// b. Add color at end
// let colorToAddEnd = prompt("Enter a color to add at the end:");
// colors.push(colorToAddEnd);

// c. Add two colors at beginning
colors.unshift("Purple", "Pink");

// d. Delete first color
colors.shift();

// e. Delete last color
colors.pop();

// f. Add at specific index
// let indexToAdd = +prompt("Enter index to add color:");
// let colorName = prompt("Enter color name:");
// colors.splice(indexToAdd, 0, colorName);

// g. Delete from specific index
// let indexToDelete = +prompt("Enter index to delete color(s):");
// let numToDelete = +prompt("Enter how many colors to delete:");
// colors.splice(indexToDelete, numToDelete);

document.write("Updated Colors: " + colors.join(", ") + "<br>");

// 10. Sort student scores
let scores = [320, 230, 480, 120];
scores.sort((a, b) => a - b);
document.write("<h3>Sorted Scores:</h3>" + scores.join(", ") + "<br>");

// 11. Copy city names
let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
let selectedCities = cities.slice(1, 4);
document.write("<h3>Selected Cities:</h3>" + selectedCities.join(", ") + "<br>");

// 12. Join array into single string
let arr = ["This", " is", " my", " cat"];
let singleString = arr.join("");
document.write("<h3>Joined String:</h3>" + singleString + "<br>");

// 13. FIFO (Queue)
let fifoArray = [];
fifoArray.push("Keyboard");
fifoArray.push("Mouse");
fifoArray.push("Printer");
fifoArray.push("Monitor");

document.write("<h3>FIFO (Queue):</h3>");
while (fifoArray.length > 0) {
    document.write(fifoArray.shift() + "<br>");
}

// 14. LIFO (Stack)
let lifoArray = [];
lifoArray.push("Keyboard");
lifoArray.push("Mouse");
lifoArray.push("Printer");
lifoArray.push("Monitor");

document.write("<h3>LIFO (Stack):</h3>");
while (lifoArray.length > 0) {
    document.write(lifoArray.pop() + "<br>");
}

// 15. Dropdown of phone manufacturers
let phoneManufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write("<h3>Phone Manufacturers:</h3>");
document.write("<select>");
for (let i = 0; i < phoneManufacturers.length; i++) {
    document.write("<option>" + phoneManufacturers[i] + "</option>");
}
document.write("</select>");
