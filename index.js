 // Chapter 1: Arrays

 // Q1. Declare an empty array using JS literal notation.
// var studentNames = [];
// document.write("A1. var studentNames = [];");

 // Q2. Declare an empty array using JS object notation.
// var names = new Array();
// document.write("A2. var names = new Array();");

 // Q3. Declare and initialize a strings array.
// var fruits1 = ["Apple", "Banana", "Mango"];
// document.write("A3. " + fruits1);

// // Q4. Declare and initialize a numbers array.
// var numbers = [10, 20, 30, 40, 50];
// document.write("A4. " + numbers);

// Q5. Declare and initialize a boolean array.
// var booleanArray = [true, false, true];
// document.write("A5. " + booleanArray);

// Q6. Declare and initialize a mixed array.
// var mixedArray = ["Ali", 20, true];
// document.write("A6. " + mixedArray);

// Q7. Store education qualifications in an array.
// var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
// document.write("A7. Qualifications:<br>");
// for (var i = 0; i < qualifications.length; i++) {
//     document.write((i + 1) + ") " + qualifications[i] + "<br>");
// }

// // Q8. Store 3 student names and their scores. Show score and percentage.
// var students = ["Michael", "John", "Tony"];
// var scores = [320, 230, 480];
// document.write("A8.<br>");
// for (var i = 0; i < students.length; i++) {
//     var percentage = scores[i] / 500 * 100;
//     document.write("Score of " + students[i] + " is " + scores[i] +
//         ". Percentage: " + percentage + "%<br>");
// }

// // Q9. Work with colors array.
// var colors = ["Red", "Green", "Blue"];
// document.write("A9. Colors: " + colors + "<br>");
// var addBeginning = prompt("Q9: Enter a color to add at beginning:");
// if (addBeginning) {
//     colors.unshift(addBeginning);
// }
// document.write("After adding at beginning: " + colors + "<br>");

// var addEnd = prompt("Enter a color to add at end:");
// if (addEnd) {
//     colors.push(addEnd);
// }
// document.write("After adding at end: " + colors + "<br>");

// colors.unshift("Black", "White");
// document.write("After adding two colors at beginning: " + colors + "<br>");

// colors.shift();
// document.write("After deleting first color: " + colors + "<br>");

// colors.pop();
// document.write("After deleting last color: " + colors + "<br>");

// var colorIndex = prompt("Enter index where you want to add a color:");
// var colorName = prompt("Enter color name:");
// if (colorName) {
//     colors.splice(Number(colorIndex), 0, colorName);
// }
// document.write("After adding at selected index: " + colors + "<br>");

// var deleteIndex = prompt("Enter index from where you want to delete colors:");
// var deleteNumber = prompt("How many colors you want to delete?");
// colors.splice(Number(deleteIndex), Number(deleteNumber));
// document.write("After deleting colors: " + colors + "<br>");

// Q10. Sort student scores in ascending order.
// var studentScores = [320, 230, 480, 120];
// document.write("A10. Scores of Students: " + studentScores + "<br>");
// studentScores.sort(function(a, b) {
//     return a - b;
// });
// document.write("Ordered Scores of Students: " + studentScores);

// Q11. Copy 3rd and 4th cities from cities array.
// var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
// var selectedCities = cities.slice(2, 4);
// document.write("A11. Cities list: " + cities + "<br>");
// document.write("Selected cities list: " + selectedCities);

// Q12. Make a string using join method.
// var arr = ["This", "is", "my", "cat"];
// var singleString = arr.join(" ");
// document.write("A12. Array: " + arr + "<br>");
// document.write("String: " + singleString);

// Q13. FIFO (First In First Out).
// var devices1 = ["keyboard", "mouse", "printer", "monitor"];
// document.write("A13. Devices: " + devices1 + "<br>");
// while (devices1.length > 0) {
//     document.write("Out: " + devices1.shift() + "<br>");
// }

// Q14. LIFO (Last In First Out).
// var devices2 = ["keyboard", "mouse", "printer", "monitor"];
// document.write("A14. Devices: keyboard, mouse, printer, monitor<br>");
// while (devices2.length > 0) {
//     document.write("Out: " + devices2.pop() + "<br>");
// }

// Q15. Show phone manufacturers in a dropdown.
// var phones = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
// document.write("A15. <select>");
// for (var i = 0; i < phones.length; i++) {
//     document.write("<option>" + phones[i] + "</option>");
// }
// document.write("</select>");

// Chapter 2: Arrays and Loops

// Q1. Declare an empty multidimensional array.
// var emptyArray = [[], []];
// document.write("A1. var emptyArray = [[], []];");

// Q2. Make the given matrix.
// var matrix = [
//     [0, 1, 2, 3],
//     [1, 0, 1, 2],
//     [2, 1, 0, 1]
// ];
// document.write("A2.<br>");
// for (var i = 0; i < matrix.length; i++) {
//     document.write(matrix[i] + "<br>");
// }

// Q3. Print counting from 1 to 10.
// document.write("A3.<br>");
// for (var i = 1; i <= 10; i++) {
//     document.write(i + "<br>");
// }

// Q4. Print multiplication table of any number.
// var tableNumber = prompt("Enter a number for table:");
// var tableLength = prompt("Enter length of table:");
// document.write("A4. Multiplication table of " + tableNumber + "<br>");
// for (var i = 1; i <= tableLength; i++) {
//     document.write(tableNumber + " x " + i + " = " + (tableNumber * i) + "<br>");
// }

// Q5. Print fruits array using for loop.
// var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
// document.write("A5.<br>");
// for (var i = 0; i < fruits.length; i++) {
//     document.write(fruits[i] + "<br>");
// }
// for (var i = 0; i < fruits.length; i++) {
//     document.write("Element at index " + i + " is " + fruits[i] + "<br>");
// }

// // Q6. Generate the given series.
// document.write("A6.<br><b>Counting:</b><br>");
// for (var i = 1; i <= 15; i++) {
//     document.write(i + ", ");
// }
// document.write("<br><br><b>Reverse counting:</b><br>");
// for (var i = 10; i >= 1; i--) {
//     document.write(i + ", ");
// }
// document.write("<br><br><b>Even:</b><br>");
// for (var i = 0; i <= 20; i += 2) {
//     document.write(i + ", ");
// }
// document.write("<br><br><b>Odd:</b><br>");
// for (var i = 1; i < 20; i += 2) {
//     document.write(i + ", ");
// }
// document.write("<br><br><b>Series:</b><br>");
// for (var i = 2; i <= 20; i += 2) {
//     document.write(i + "k, ");
// }

// Q7. Search item in bakery array.
// var bakery = ["cake", "apple pie", "cookie", "chips", "patties"];
// var searchItem = prompt("Welcome to ABC Bakery. What do you want to order?");
// var itemIndex = bakery.indexOf(searchItem);
// if (itemIndex !== -1) {
//     document.write("A7. " + searchItem + " is available at index " + itemIndex + " in our bakery.");
// } else {
//     document.write("A7. We are sorry. " + searchItem + " is not available in our bakery.");
// }

// Q8. Find the largest number in array.
// var arrayNumbers = [24, 53, 78, 91, 12];
// var largest = Math.max(...arrayNumbers);
// document.write("A8. Array items: " + arrayNumbers + "<br>");
// document.write("The largest number is " + largest);

// Q9. Find the smallest number in array.
// var smallest = Math.min(...arrayNumbers);
// document.write("A9. Array items: " + arrayNumbers + "<br>");
// document.write("The smallest number is " + smallest);

// Q10. Print multiples of 5 from 1 to 100.
// document.write("A10. ");
// for (var i = 5; i <= 100; i += 5) {
//     document.write(i + ", ");
// }
