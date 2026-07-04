// Welcome Message

function showMessage() {
    alert("Welcome to FoodExpress! Enjoy your food ordering experience.");
}

// Login Validation

function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "" || password === "") {

        alert("Please enter both username and password.");

    } else {

        alert("Login Successful!");

    }

}


// Shopping Cart

let cart = [];
let total = 0;


// Add Items to Cart

function addToCart(item, price) {

    cart.push({
        name: item,
        price: price
    });

    total += price;

    displayCart();

    alert(item + " added to cart.");

}


// Display Cart

function displayCart() {

    let cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    for (let i = 0; i < cart.length; i++) {

        let li = document.createElement("li");

        li.innerHTML = cart[i].name + " - ₹" + cart[i].price;

        cartItems.appendChild(li);

    }

    document.getElementById("total").innerHTML = total;

}


// Checkout

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty.");

    }

    else {

        alert("Order Placed Successfully!\nTotal Amount: ₹" + total);

        cart = [];

        total = 0;

        displayCart();

    }

}


// Search Food (Future Feature)

function searchFood() {

    alert("Search feature will be available in future updates.");

}


// Order Tracking (Future Feature)

function trackOrder() {

    alert("Order Tracking feature coming soon.");

}


// Logout

function logout() {

    alert("Logged out successfully.");

}