//CST 310 - JavaScript Online Shop
//Instructor: Nelson Stewart
//Student: Christopher Crawley
//Week 1: Define exactly one product using JavaScript variables.
const productName = "Labrador Retriever Collar";
let price = 24.99;
let inStock = true;
const category = "Dog Accessories";

// Display each property with a clear label in the browser console.
console.log("Product Name:", productName);
console.log("Price:", price);
console.log("In Stock:", inStock);
console.log("Category:", category);

function logProductName(productName) {
    console.log("Product Name: " + productName);
}

logProductName("Labrador Retriever Collar");