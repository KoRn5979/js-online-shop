
// CST 310 - JavaScript Online Shop
// Instructor: Nelson Stewart
// Student: Christopher Crawley

// Global products array
const products = [
    {
        productName: "Labrador Dog Boots",
        price: 24.99,
        category: "Footwear",
        inStock: true,
        image: "labrador dog boots.jpg"
    },
    {
        productName: "Waterproof Dog Boots",
        price: 34.99,
        category: "Footwear",
        inStock: false,
        image: "waterproof dog boots.jpg"
    },
    {
        productName: "Labrador Dog Food",
        price: 59.99,
        category: "Food item",
        inStock: true,
        image: "labrador dog food.jpg"
    },
    {
        productName: "Dog Training Treats",
        price: 9.99,
        category: "Food item",
        inStock: true,
        image: "dog training treats.jpg"
    }
];

// Empty shopping cart
const cart = [];

// Display the products array in the console
console.log("Products Array:", products);


// Add a product to the shopping cart
function addToCart(productName) {

    // Find the matching product
    const product = products.find(
        item => item.productName === productName
    );

    // Select the confirmation message element
    const message = document.getElementById("cart-message");

    // Check whether the product exists
    if (!product) {
        message.textContent = productName + " was not found.";

    // Check whether the product is available
    } else if (!product.inStock) {
        message.textContent = productName + " is out of stock.";

    } else {

        // Add the product to the cart array
        cart.push(product);

        // Display a confirmation message
        message.textContent = productName + " added to cart.";

        // Update the shopping cart badge in real time
        document.getElementById("cart-count").textContent =
            cart.length;

        // Update the shopping cart contents
        viewCart();
    }

    console.log(message.textContent);
}


// Display the shopping cart contents and total
function viewCart() {

    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    let total = 0;

    // Clear the previous shopping cart display
    cartItems.textContent = "";

    console.log("--- Shopping Cart ---");

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is currently empty.";
    }

    // Loop through each product in the shopping cart
    for (const item of cart) {

        // Create a paragraph for each cart item
        const cartItem = document.createElement("p");

        cartItem.textContent =
            item.productName + ": $" + item.price.toFixed(2);

        // Append the item to the shopping cart container
        cartItems.appendChild(cartItem);

        // Calculate the shopping cart total
        total += item.price;

        console.log(cartItem.textContent);
    }

    // Update the total displayed on the webpage
    cartTotal.textContent = "Cart Total: $" + total.toFixed(2);

    console.log(cartTotal.textContent);
}


// Filter products by their selected category
function filterByCategory(category) {

    // Display every product when All Products is selected
    if (category === "All") {
        renderProducts(products);

    } else {

        // Create an array containing matching products
        const filteredProducts = products.filter(
            product => product.category === category
        );

        // Re-render the product grid with matching products
        renderProducts(filteredProducts);
    }

    console.log("Selected Category: " + category);
}


// Dynamically render product cards
function renderProducts(productsToDisplay) {

    // Select the product grid container
    const productGrid = document.getElementById("product-grid");

    // Clear existing cards to prevent duplicate products
    productGrid.textContent = "";

    // Loop through the array passed to the function
    productsToDisplay.forEach(product => {

        // Create the product card
        const card = document.createElement("article");
        card.classList.add("product");

        // Create the product image
        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.productName;
        image.classList.add("product-image");

        // Create the product name
        const name = document.createElement("h3");
        name.textContent = product.productName;

        // Create the product category
        const category = document.createElement("p");
        category.textContent = "Category: " + product.category;

        // Create the product price
        const price = document.createElement("p");
        price.classList.add("price");
        price.textContent = "$" + product.price.toFixed(2);

        // Display product availability
        const availability = document.createElement("p");

        availability.textContent = product.inStock
            ? "Availability: In stock"
            : "Availability: Out of stock";

        // Create the Add to Cart button
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Add to Cart";

        // Attach a click event listener to the button
        // Pass the correct product name to addToCart()
        button.addEventListener("click", () => {
            addToCart(product.productName);
        });

        // Append each element to the product card
        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(price);
        card.appendChild(category);
        card.appendChild(availability);
        card.appendChild(button);

        // Append the completed card to the product grid
        productGrid.appendChild(card);
    });
}


// Dynamically create category filter buttons
function renderCategoryFilters() {

    // Select the category filter container
    const filterContainer =
        document.getElementById("category-filters");

    // Clear any existing category buttons
    filterContainer.textContent = "";

    // Define the available categories
    const categories = ["All", "Footwear", "Food item"];

    // Loop through each category
    categories.forEach(category => {

        // Create a category filter button
        const button = document.createElement("button");
        button.type = "button";

        // Set the displayed button text
        button.textContent =
            category === "All" ? "All Products" : category;

        // Filter and re-render products when clicked
        button.addEventListener("click", () => {
            filterByCategory(category);
        });

        // Append the button to the filter container
        filterContainer.appendChild(button);
    });
}


// Initialize the Online Shop when the script executes
renderCategoryFilters();
renderProducts(products);
viewCart();
