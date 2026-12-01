//CST 310 - JavaScript Online Shop
//Instructor: Nelson Stewart
//Student: Christopher Crawley

// Part A: Global scope
const products = [
    {
        productName: "Labrador Dog Boots",
        price: 24.99,
        category: "Footwear",
        inStock: true
    },
    {
        productName: "Waterproof Dog Boots",
        price: 34.99,
        category: "Footwear",
        inStock: false
    },
    {
        productName: "Labrador Dog Food",
        price: 59.99,
        category: "Food item",
        inStock: true
    },
    {
        productName: "Dog Training Treats",
        price: 9.99,
        category: "Food item",
        inStock: true
    }
];

// Empty shopping cart
const cart = [];

// Display the products array
console.log("Products Array:", products);

// Part B: Functions

// Function declaration
function addToCart(productName) {

    // Function scope
    const product = products.find(
        item => item.productName === productName
    );

    if (!product) {
        console.log(productName + " was not found.");
    } else if (!product.inStock) {
        console.log(productName + " is out of stock.");
    } else {
        cart.push(product);

        // Block scope
        const message = productName + " added to cart.";
        console.log(message);

        // Update the cart count on the webpage
        document.getElementById("cart-count").textContent =
            cart.length;
    }
}

// Function declaration
function viewCart() {

    // Function scope
    let total = 0;

    console.log("--- Shopping Cart ---");

    for (const item of cart) {

        // Block scope
        const itemPrice = item.price;

        console.log(
            item.productName + ": $" + itemPrice.toFixed(2)
        );

        total += itemPrice;
    }

    console.log("Cart Total: $" + total.toFixed(2));
}

// Function declaration
function filterByCategory(category) {

    // Function scope
    const filteredProducts = products.filter(
        product => product.category === category
    );

    console.log("--- Category: " + category + " ---");

    filteredProducts.forEach(product => {
        console.log(
            product.productName + ": $" +
            product.price.toFixed(2)
        );
    });
}


// Call addToCart to demonstrate all three outcomes
addToCart("Labrador Dog Boots");
addToCart("Dog Training Treats");
addToCart("Waterproof Dog Boots");
addToCart("Dog Shampoo");

// Display the shopping cart
viewCart();

// Display products by category
filterByCategory("Food item");