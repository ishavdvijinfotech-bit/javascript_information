// var name = "John";
// let age = 25;

// if (true) {
//     var name = "Doe";
//     let age = 30;
// }
// console.log(name);

// Write a regex to validate an email address (e.g., user@domain.com) and test it against valid and invalid emails.

// const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// function validateEmail(email) {
//     if (emailRegex.test(email)) {
//         console.log(email + " is a valid email address");
//     } else {
//         console.log(email + " is an invalid email address");
//     }
// }

// validateEmail("user@domain.com");
// validateEmail("use @domain.com");


// Create a regex to extract all email addresses from a paragraph of text using match.

// const text = `
//     Contact us at support@gmail.com.
//     You can also email admin@yahoo.com
//     or reach Alice at alice123@domain.com.
// `;

// const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
// const emails = text.match(emailRegex);
// console.log(emails);


// Use replace with a regex to convert all instances of "color" to "colour" in a string.


// let text = "I like the color blue. My favorite color is red.";
// let result = text.replace(/color/g, "colour");
// console.log(result);


// Write a regex to validate a password with at least 8 characters, including one uppercase, one lowercase, one digit, and one special character.

// const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

// function validatePassword(password) {
//     if (passwordRegex.test(password)) {
//         console.log("Valid password");
//     } else {
//         console.log("Invalid password");
//     }
// }
// validatePassword("Hello@123");
// validatePassword("JavaScript@1");


// Create a regex to split a string into an array of words, ignoring multiple spaces or punctuation.

// const text = "Hello,   world! JavaScript is awesome. How are you?";
// const words = text.match(/[a-zA-Z0-9]+/g);
// console.log(words);


// Write a function that uses a regex to test if a string is a valid URL and extracts its protocol (e.g., "https") using match.

// const urlRegex = /^(https?|ftp):\/\/[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/;

// function validateURL(url) {
//     if (urlRegex.test(url)) {
//         const protocol = url.match(/^([a-zA-Z]+):\/\//);
//         console.log("Valid URL");
//         console.log("Protocol:", protocol[1]);
//     } else {
//         console.log("Invalid URL");
//     }
// }
// validateURL("https://www.google.com");
// validateURL("http://example.com");
// validateURL("www.google.com");


// Create a regex to find and replace all phone numbers in a text with a masked version (e.g., 123-456-7890 to XXX-XXX-7890).

// const text = "Contact numbers: 123-456-7890, 987-654-3210";
// const phoneRegex = /\d{3}-\d{3}-(\d{4})/g;
// const result = text.replace(phoneRegex, "XXX-XXX-$1");
// console.log(result);


// Write a function that uses a regex to validate a date in the format MM/DD/YYYY and returns true/false.

// const dateRegex = /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/;

// function validateDate(date) {
//     return dateRegex.test(date);
// }

// console.log(validateDate("12/18/2026"));
// console.log(validateDate("06/30/2024"));
// console.log(validateDate("2026/12/18"));
// console.log(validateDate("1/5/2026"));

// Create a regex to extract all hashtags (e.g., #javascript) from a string and log them.

// const text = "I love #javascript and #coding. Learning #NodeJS is fun! #webdevelopment";
// const hashtagRegex = /#[a-zA-Z0-9_]+/g;
// const hashtags = text.match(hashtagRegex);
// console.log(hashtags);


// Write a function that uses a regex to clean a string by removing extra spaces and converting to title case.

function cleanString(str) {
    let cleaned = str.replace(/\s+/g, " ").trim();
    let result = cleaned.replace(/\b\w/g, function(char) {
        return char.toUpperCase();
    });
    return result;
}
const text = "  hello    world!   welcome   to javascript  ";
console.log(cleanString(text));

