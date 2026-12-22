// Create an array of 5 fruits and print it.

// let fruit = ["Apple", "Banana","Orange","grapes","Mongo"];
// console.log(fruit);


// Create an empty array and add 3 numbers to it using index assignment.

// let numbers = [];
// numbers[0] = 10;
// numbers[1] = 20;
// numbers[2] = 30;
// console.log(numbers);


// Use the Array constructor to create an array of length 4.


// let fruits = new Array(4);
// console.log(fruits);
// console.log(fruits.length);


// Access the third element in an array [10, 20, 30, 40, 50] and change it to 35.


// let numbers = [10, 20, 30, 40, 50];
// numbers[2] = 35;
// console.log(numbers);

// Replace the first and last elements in ['a', 'b', 'c', 'd'] with 'x' and 'y' respectively.

// let letters = ['a', 'b', 'c', 'd'];
// letters[0] = 'x';
// letters[3] = 'y';
// console.log(letters);


// Use push, pop, shift, and unshift to modify an array of numbers.


// let numbers = [10, 20, 30];
// console.log("Original Array:", numbers);
// numbers.push(40);
// console.log("After push:", numbers);
// numbers.pop();
// console.log("After pop:", numbers);
// numbers.shift();
// console.log("After shift:", numbers);
// numbers.unshift(5);
// console.log("After unshift:", numbers);


// Use splice to remove two elements from the middle of an array

// let numbers = [10, 20, 30, 40, 50, 60];
// numbers.splice(2, 2);
// console.log(numbers);


// Use slice to copy the last three elements of [1,2,3,4,5,6]

// let numbers = [1, 2, 3, 4, 5, 6];
// let result = numbers.slice(-3);
// console.log(result);


// Use map to create a new array that doubles each number in [1, 2, 3, 4].


// let numbers = [1, 2, 3, 4];
// let doubled = numbers.map(num => num * 2);
// console.log(doubled);


// Use filter to return only the odd numbers from [5, 6, 7, 8, 9]

// let numbers = [5, 6, 7, 8, 9];
// let oddNumbers = numbers.filter(num => num % 2 !== 0);
// console.log(oddNumbers);


// Use reduce to find the sum of all numbers in [1, 2, 3, 4, 5].

// let numbers = [1, 2, 3, 4, 5];
// let sum = numbers.reduce((total, num) => total + num, 0);
// console.log(sum);


// Use find to locate the first number greater than 10 in [5, 12, 8, 130, 44]

// let numbers = [5, 12, 8, 130, 44];
// let result = numbers.find(function(num) {
//     return num > 10;
// });
// console.log(result);


// Use includes to check if 9 is in the array [3, 6, 9, 12].

// let numbers = [3, 6, 9, 12];
// let result = numbers.includes(9);
// console.log(result);


// Destructure the first two elements from [100, 200, 300] into variables a and b.

// let numbers = [100, 200, 300];
// let [a, b] = numbers;
// console.log("a =", a);
// console.log("b =", b);


// Use destructuring with rest to assign the first element to head and the rest to tail.

// let numbers = [10, 20, 30, 40, 50];
// let [head, ...tail] = numbers;
// console.log("Head:", head);
// console.log("Tail:", tail);

// Access the element 42 from this nested array: [[1, 2], [3, 4], [5, [6, 42]]]

// let numbers = [[1, 2], [3, 4], [5, [6, 42]]];
// let result = numbers[2][1][1];
// console.log(result);


// Use call to invoke a function greet with an object {name: "Mike"} as this.

// function greet() {
//     console.log("Hello, " + this.name);
// }
// let person = { name: "Hi" };
// greet.call(person);


// Use apply to invoke the same greet function with arguments passed as an array.

// function greet(greeting, punctuation) {
//     console.log(greeting + ", " + this.name + punctuation);
// }
// let person = { name: "Hi" };
// greet.apply(person, ["Hello", "!"]);


// Use bind to create a function bound to {city: "New York"} that logs a message using this.city.
// function showCity() {
//     console.log("City: " + this.city);
// }
// let location = { city: "New York" };
// let boundFunction = showCity.bind(location);
// boundFunction();


// Create an object with a method that uses this to log the object's name.

// let person = {
//     name: "Mike",
//     greet: function() {
//         console.log("My name is " + this.name);
//     }
// };
// person.greet();

// Demonstrate how this behaves differently in an arrow function inside an object method.

// let person = {
//     name: "Mike",
//     greet: function() {
//         console.log("function:", this.name);
//     }
// };
// person.greet();


// Write a constructor function that sets this.name and logs it using a method.
// function Person(name) {
//     this.name = name;
//     this.greet = function() {
//         console.log("My name is " + this.name);
//     };
// }
// let person1 = new Person("Mike");
// person1.greet();



// Write a function that uses a try...catch block to parse a JSON string and logs an error if the JSON is invalid.
// function parseJSON(jsonString) {
//     try {
//         let result = JSON.parse(jsonString);
//         console.log("Parsed JSON:", result);
//     } catch (error) {
//         console.log("Error: Invalid JSON!");
//     }
// }
// parseJSON('{"name": "Mike", "age": 25}');


// Create a try...catch block to handle a division by zero operation and log a custom error message.

// try {
//     let a = 10;
//     let b = 0;
//     if (b === 0) {
//         throw new Error("Division by zero is not allowed!");
//     }
//     let result = a / b;
//     console.log("Result:", result);
// } catch (error) {
//     console.log("Custom Error:", error.message);
// }

// Write a function that attempts to access a property of an undefined object inside a try...catch block and logs the error

// function accessProperty() {
//     try {
//         let person;
//         console.log(person.name);
//     } catch (error) {
//         console.log("Error:", error.message);
//     }
// }
// accessProperty();


// Use a try...catch block to handle an array index out-of-bounds error and return a default value if the error occurs


// Create a function
// function getElement(arr, index) {
//     try {
//         if (index < 0 || index >= arr.length) {
//             throw new Error("Array index out of bounds!");
//         }
//         return arr[index];
//     } catch (error) {
//         console.log("Error:", error.message);
//         return "Default Value";
//     }
// }
// let numbers = [10, 20, 30, 40];
// console.log(getElement(numbers, 2));
// console.log(getElement(numbers, 5));


// Create a try...catch block to catch an error from a function that performs a risky mathematical operation (e.g., Math.sqrt(-1)).

// function calculateSquareRoot(number) {
//     try {
//         if (number < 0) {
//             throw new Error("Cannot calculate square root of a negative number!");
//         }
//         let result = Math.sqrt(number);
//         console.log("Square Root:", result);
//     } catch (error) {
//         console.log("Error:", error.message);
//     }
// }
// calculateSquareRoot(25);
// calculateSquareRoot(-1);


// 18/12/2026

// Write a function that throws an error if the input is not a positive number.
// function checkPositiveNumber(num) {
//     if (typeof num !== "number" || num <= 0 || !Number.isFinite(num)) {
//         throw new Error("Input must be a positive number");
//     }
//     return num;
// }
// console.log(checkPositiveNumber(10));
// console.log(checkPositiveNumber(-5));


// Create a function that uses throw to reject inputs longer than 10 characters and handles the error with try...catch.
// function checkLength(input) {
//     try {
//         if (input.length > 10) {
//             throw new Error("Input must not exceed 10 characters");
//         }
//         console.log("Valid input:", input);
//     } catch (error) {
//         console.log("Error:", error.message);
//     }
// }
// checkLength("Hello");
// checkLength("HelloWorld123");


// Write a function that throws a custom error if a user’s age is less than 18 and logs the error message.
// function checkAge(age) {
//     try {
//         if (age < 18) {
//             throw new Error("You must be at least 18 years old.");
//         }
//         console.log("You are eligible.");
//     } catch (error) {
//         console.log("Error:", error.message);
//     }
// }
// checkAge(20);
// checkAge(16);


// Use throw to create an error in a function that validates a username (e.g., must contain only letters and numbers)

// function validateUsername(username) {
//     try {
//         if (!/^[a-zA-Z0-9]+$/.test(username)) {
//             throw new Error("Username must contain only letters and numbers.");
//         }
//         console.log("Valid username:", username);
//     } catch (error) {
//         console.log("Error:", error.message);
//     }
// }
// validateUsername("12345"); 


// Write a function that throws an error if an array is empty and catches it to return a default message.

// function checkArray(arr) {
//     try {
//         if (arr.length === 0) {
//             throw new Error("Array is empty");
//         }
//         return arr;
//     } catch (error) {
//         return "Default message: Please provide some values in the array.";
//     }
// }
// console.log(checkArray([10, 20, 30]));
// console.log(checkArray([]));


// Create a function that throws a new Error object with a custom message and catches it to log the message.

// function showError() {
//     try {
//         throw new Error("Something went wrong! Please try again.");
//     } catch (error) {
//         console.log("Error:", error.message);
//     }
// }
// showError();


// Use a RangeError in a function that checks if a number is within a valid range (e.g., 1 to 100) and catches the error.

// function checkRange(num) {
//     try {
//         if (num < 1 || num > 100) {
//             throw new RangeError("Number must be between 1 and 100.");
//         }
//         console.log("Valid number:", num);
//     } catch (error) {
//         console.log("Error:", error.message);
//     }
// }
// checkRange(50);
// checkRange(150);


// Create a custom error class (e.g., ValidationError) and throw it in a function that validates an email address

// class ValidationError extends Error {
//     constructor(message) {
//         super(message);
//         this.name = "ValidationError";
//     }
// }
// function validateEmail(email) {
//     try {
//         if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//             throw new ValidationError("Invalid email address!");
//         }
//         console.log("Valid email:", email);
//     } catch (error) {
//         console.log(error.name + ":", error.message);
//     }
// }
// validateEmail("isha@gmail.com");

// Write a function that throws a ReferenceError by accessing an undefined variable and catches it to log its name and message.

// function checkReferenceError() {
//     try {
//         console.log(undefinedVariable);
//     } catch (error) {
//         console.log("Error Name:", error.name);
//         console.log("Error Message:", error.message);
//     }
// }
// checkReferenceError();

// Write a function that uses a try...catch block to parse a JSON string, throws a custom SyntaxError if invalid, and logs the error details.

// function parseJSON(jsonString) {
//     try {
//         let result;
//         try {
//             result = JSON.parse(jsonString);
//         } catch (error) {
//             throw new SyntaxError("Invalid JSON format!");
//         }
//         console.log("Parsed JSON:", result);
//     } catch (error) {
//         console.log("Error Name:", error.name);
//         console.log("Error Message:", error.message);
//     }
// }
// parseJSON('{"name":"Jiya","age":20}');
// parseJSON('{"name":"Jiya",age:20}');

// Create a function that validates user input (e.g., must be a number between 0 and 10), throws a RangeError if invalid, and catches it to return a default value.

// function validateInput(num) {
//     try {
//         if (typeof num !== "number" || num < 0 || num > 10 || !Number.isFinite(num)) {
//             throw new RangeError("Number must be between 0 and 10.");
//         }
//         return num;
//     } catch (error) {
//         console.log("Error:", error.message);
//         return 5;
//     }
// }
// console.log(validateInput(7));
// console.log(validateInput(15));

// Write a function that attempts to fetch data (simulated with a function) using try...catch, throws a custom error if the data is null, and logs the error message.

// function fetchData() {
//     return null;
// }
// class DataError extends Error {
//     constructor(message) {
//         super(message);
//         this.name = "DataError";
//     }
// }
// function getData() {
//     try {
//         let data = fetchData();
//         if (data === null) {
//             throw new DataError("Data not found!");
//         }
//         console.log("Fetched Data:", data);
//     } catch (error) {
//         console.log("Error Name:", error.name);
//         console.log("Error Message:", error.message);
//     }
// }
// getData();


// Use a try...catch block to handle an async function that throws a TypeError for invalid input and logs the error’s stack trace.

// async function checkInput(input) {
//     if (typeof input !== "string") {
//         throw new TypeError("Input must be a string!");
//     }
//     return "Valid input: " + input;
// }
// async function handleInput() {
//     try {
//         let result = await checkInput(123);
//         console.log(result);
//     } catch (error) {
//         console.log("Error Name:", error.name);
//         console.log("Error Message:", error.message);
//         console.log("Stack Trace:", error.stack);
//     }
// }
// handleInput();

// Create a function that processes an array, throws a custom error class if the array contains non-numbers, and catches it to log the error’s name and message.

// class ValidationError extends Error {
//     constructor(message) {
//         super(message);
//         this.name = "ValidationError";
//     }
// }
// function processArray(arr) {
//     try {
//         for (let item of arr) {
//             if (typeof item !== "number") {
//                 throw new ValidationError("Array must contain only numbers!");
//             }
//         }
//         console.log("Valid Array:", arr);
//     } catch (error) {
//         console.log("Error Name:", error.name);
//         console.log("Error Message:", error.message);
//     }
// }
// processArray([10, 20, 30]);
// processArray([10, "Hello", 30]);


// Write a function that accepts a callback and invokes it after a 1-second delay with a message.
// function delayedMessage(callback) {
//     setTimeout(function() {
//         callback("Hello! This message appears after 1 second.");
//     }, 1000);
// }
// function showMessage(message) {
//     console.log(message);
// }
// delayedMessage(showMessage);


// Create a function that processes an array of numbers, passing each number to a callback to triple it and return the new array

// function processArray(arr, callback) {
//     let newArray = [];
//     for (let num of arr) {
//         newArray.push(callback(num));
//     }
//     return newArray;
// }
// function triple(num) {
//     return num * 3;
// }
// let numbers = [1, 2, 3, 4, 5];
// let result = processArray(numbers, triple);
// console.log(result);


// Write a callback-based function to simulate fetching user data (e.g., { id: 1, name: "User1" }) after a delay.

// function fetchUserData(callback) {
//     setTimeout(function() {
//         let user = {
//             id: 1,
//             name: "User1"
//         };
//         callback(user);
//     }, 2000);
// }
// function displayUser(user) {
//     console.log("User ID:", user.id);
//     console.log("User Name:", user.name);
// }
// fetchUserData(displayUser);


// Create a chain of three callback functions that execute in sequence, each adding a message to the previous result.

// function first(callback) {
//     let message = "Hello";
//     callback(message);
// }
// function second(message, callback) {
//     message = message + " Welcome";
//     callback(message);
// }
// function third(message, callback) {
//     message = message + " to JavaScript!";
//     callback(message);
// }
// first(function(result1) {
//     second(result1, function(result2) {
//         third(result2, function(result3) {
//             console.log(result3);
//         });
//     });
// });


// Simulate a file read operation with a callback that handles errors (e.g., return an error for invalid files).

// function readFile(filename, callback) {
//     setTimeout(function() {
//         if (filename !== "data.txt") {
//             callback("Error: File not found!", null);
//         } else {
//             callback(null, "File content: Hello, Welcome to JavaScript!");
//         }
//     }, 1000);
// }
// function handleFile(error, data) {
//     if (error) {
//         console.log(error);
//     } else {
//         console.log(data);
//     }
// }
// readFile("data.txt", handleFile);
// readFile("wrong.txt", handleFile);


// Create a Promise that resolves with a message after a 2-second delay and log the result using .then.

// let myPromise = new Promise(function(resolve, reject) {
//     setTimeout(function() {
//         resolve("Hello! Promise resolved successfully.");
//     }, 2000);
// });
// myPromise.then(function(result) {
//     console.log(result);
// });


// Write a Promise that rejects with an error if the input is not a number, and handle the error with .catch.

// function checkNumber(num) {
//     return new Promise(function (resolve, reject) {
//         if (typeof num !== "number") {
//             reject(new Error("Input must be a number!"));
//         } else {
//             resolve("Valid number: " + num);
//         }
//     });
// }
// checkNumber("Hello")
//     .then(function (result) {
//         console.log(result);
// })
//     .catch(function (error) {
//         console.log("Error:", error.message);
// });
// checkNumber(25)
//     .then(function (result) {
//         console.log(result);
// })
//     .catch(function (error) {
//         console.log("Error:", error.message);
// });


// Chain multiple .then calls to perform sequential operations (e.g., add 10, then multiply by 2) on an initial Promise value.

// let myPromise = new Promise(function (resolve, reject) {
//     resolve(5);
// });
// myPromise
//     .then(function (result) {
//         console.log("Initial Value:", result);
//         return result + 10;
// })
//     .then(function (result) {
//         console.log("After Adding 10:", result);
//         return result * 2;F
// })
//     .then(function (result) {
//         console.log("After Multiplying by 2:", result);
// })
//     .catch(function (error) {
//         console.log("Error:", error.message);
// });


// Use .finally to log a completion message regardless of whether a Promise resolves or rejects.

// let myPromise = new Promise(function(resolve, reject) {
//     let success = false;

//     if (success) {
//         resolve("Promise resolved successfully!");
//     } else {
//         reject(new Error("Something went wrong!"));
//     }
// });

// myPromise
//     .then(function (result) {
//         console.log(result);
//     })
//     .catch(function (error) {
//         console.log("Error:", error.message);
//     })
//     .finally(function () {
//         console.log("Promise execution completed!");
//     });


// Use Promise.all to handle three Promises (e.g., resolving with numbers) and log their combined results.

// let promise1 = Promise.resolve(10);
// let promise2 = Promise.resolve(20);
// let promise3 = Promise.resolve(30);


// Promise.all([promise1, promise2, promise3])
//     .then(function(results) {
//         console.log("Combined Results:", results);
// })
//     .catch(function(error) {
//         console.log("Error:", error.message);
// });

// Write an async function that awaits a Promise resolving with a message after a 1-second delay and logs it.

// function getMessage() {
//     return new Promise(function(resolve, reject) {
//         setTimeout(function() {
//             resolve("Hello! Promise resolved successfully.");
//         }, 1000);
//     });
// }
// async function displayMessage() {
//     let result = await getMessage();
//     console.log(result);
// }
// displayMessage();

// Create an async function to fetch user data (simulated with a Promise) and log the result using await.

// function fetchUserData() {
//     return new Promise(function(resolve, reject) {
//         setTimeout(function() {
//             let user = {
//                 id: 1,
//                 name: "User1",
//                 age: 20
//             };
//             resolve(user);
//         }, 2000);
//     });
// }
// async function getUser() {
//     let result = await fetchUserData();
//     console.log("User Data:", result);
// }
// getUser();


// Use await to chain two Promises sequentially, where the second Promise depends on the result of the first.

// function getUser() {
//     return new Promise(function(resolve, reject) {
//         setTimeout(function() {
//             resolve({ id: 1, name: "Jiya" });
//         }, 1000);
//     });
// }
// function getUserDetails(user) {
//     return new Promise(function(resolve, reject) {
//         setTimeout(function() {
//             resolve({
//                 id: user.id,
//                 name: user.name,
//                 age: 20
//             });
//         }, 1000);
//     });
// }
// async function displayUser() {
//     let user = await getUser();
//     console.log("User:", user);
//     let details = await getUserDetails(user);
//     console.log("User Details:", details);
// }
// displayUser();

// Write an async function that fetches multiple pieces of data (using Promise.all and await) and logs the results.

// function fetchUser() {
//     return new Promise(function(resolve, reject) {
//         setTimeout(function() {
//             resolve({ id: 1, name: "Jiya" });
//         }, 1000);
//     });
// }
// function fetchProducts() {
//     return new Promise(function(resolve, reject) {
//         setTimeout(function() {
//             resolve(["Laptop", "Mobile", "Tablet"]);
//         }, 2000);
//     });
// }
// function fetchOrders() {
//     return new Promise(function(resolve, reject) {
//         setTimeout(function() {
//             resolve(["Order1", "Order2", "Order3"]);
//         }, 1500);
//     });
// }
// async function getAllData() {
//     try {
//         let results = await Promise.all([
//             fetchUser(),
//             fetchProducts(),
//             fetchOrders()
//         ]);
//         console.log("User Data:", results[0]);
//         console.log("Products:", results[1]);
//         console.log("Orders:", results[2]);
//     } catch (error) {
//         console.log("Error:", error.message);
//     }
// }
// getAllData();


// Create an async function that simulates loading a resource and returns its content after a delay.

// async function loadResource() {
//     return new Promise(function(resolve, reject) {
//         setTimeout(function() {
//             resolve("Resource loaded successfully!");
//         }, 2000);
//     });
// }
// async function displayResource() {
//     let result = await loadResource();
//     console.log(result);
// }
// displayResource();


// Write an async function with a try-catch block to handle a Promise rejection and log the error message.

// function getData() {
//     return new Promise(function(resolve, reject) {
//         reject(new Error("Failed to fetch data!"));
//     });
// }
// async function fetchData() {
//     try {
//         let result = await getData();
//         console.log(result);
//     } catch (error) {
//         console.log("Error:", error.message);
//     }
// }
// fetchData();


// Create a Promise-based function that throws an error for invalid input and handle it using .catch.

// function checkInput(num) {
//     return new Promise(function(resolve, reject) {
//         if (typeof num !== "number" || num <= 0) {
//             reject(new Error("Invalid input! Please enter a positive number."));
//         } else {
//             resolve("Valid input: " + num);
//         }
//     });
// }
// checkInput(-5)
//     .then(function(result) {
//         console.log(result);
//     })
//     .catch(function(error) {
//         console.log("Error:", error.message);
//     });
// checkInput(10)
//     .then(function(result) {
//         console.log(result);
//     })
//     .catch(function(error) {
//         console.log("Error:", error.message);
//     });

// Use try-catch in an async function to handle errors from multiple awaited Promises.

// function getUser() {
//     return new Promise(function(resolve, reject) {
//         setTimeout(function() {
//             resolve("User data fetched successfully!");
//         }, 1000);
//     });
// }
// function getProducts() {
//     return new Promise(function(resolve, reject) {
//         setTimeout(function() {
//             reject(new Error("Failed to fetch products!"));
//         }, 2000);
//     });
// }
// function getOrders() {
//     return new Promise(function(resolve, reject) {
//         setTimeout(function() {
//             resolve("Orders fetched successfully!");
//         }, 1500);
//     });
// }
// async function fetchAllData() {
//     try {
//         let user = await getUser();
//         console.log(user);
//         let products = await getProducts();
//         console.log(products);
//         let orders = await getOrders();
//         console.log(orders);
//     } catch (error) {
//         console.log("Error:", error.message);
//     }
// }
// fetchAllData();

// Write a callback-based function that passes an error to the callback if input is invalid, and handle it in the callback.

// function checkInput(num, callback) {
//     if (typeof num !== "number" || num <= 0) {
//         callback(new Error("Invalid input! Please enter a positive number."));
//     } else {
//         callback(null, "Valid input: " + num);
//     }
// }
// function handleResult(error, result) {
//     if (error) {
//         console.log("Error:", error.message);
//     } else {
//         console.log(result);
//     }
// }
// checkInput(10, handleResult);
// checkInput(-5, handleResult);
// checkInput("Hello", handleResult);


// Combine Promise.all with try-catch to handle errors from one or more failing Promises.

// function getUser() {
//     return new Promise(function(resolve, reject) {
//         setTimeout(function() {
//             resolve("User data fetched successfully!");
//         }, 1000);
//     });
// }
// function getProducts() {
//     return new Promise(function(resolve, reject) {
//         setTimeout(function() {
//             reject(new Error("Failed to fetch products!"));
//         }, 1500);
//     });
// }
// function getOrders() {
//     return new Promise(function(resolve, reject) {
//         setTimeout(function() {
//             resolve("Orders fetched successfully!");
//         }, 2000);
//     });
// }
// async function fetchAllData() {
//     try {
//         let results = await Promise.all([
//             getUser(),
//             getProducts(),
//             getOrders()
//         ]);
//         console.log("All Results:", results);
//     } catch (error) {
//         console.log("Error:", error.message);
//     }
// }
// fetchAllData();


// Use setTimeout to log a message after a 3-second delay.


setTimeout(function() {
    console.log("Hello! This message appears after 3 seconds.");
}, 3000);


// Create a function that uses setInterval to increment a counter every second and log it.

function startCounter() {
    let count = 0;
    setInterval(function() {
        count++;
        console.log("Counter:", count);
    }, 1000);
}
startCounter();


// Write a function that uses setTimeout to simulate a delayed API call returning data

function fetchData() {
    console.log("Fetching data...");
    setTimeout(function() {
        const data = {
            id: 1,
            course: "JavaScript"
        };
        console.log("API Response:", data);
    }, 1000);
}
fetchData();

// Write a regex to validate an email address (e.g., user@domain.com) and test it against valid and invalid emails.

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(email) {
    if (emailRegex.test(email)) {
        console.log(email + " is a valid email address");
    } else {
        console.log(email + " is an invalid email address");
    }
}

validateEmail("user@domain.com");
validateEmail("use @domain.com");
