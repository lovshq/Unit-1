let array = [
   {name: "BMW M4", price: 80000, image: "M4.jpg"},
   {name: "Wine Red BMW M4", price: 80000, image: "redm4.jpg"},
   {name: "Porsche 911 Gt3RS", price: 20000, image: "Porsche.jpg"},
   {name: "Porsche 918 Spyder", price: 5000000, image: "918.jpg"},
   {name: "Chevrolet Corvette c8", price: 120000, image: "C8.jpg"},
   {name: "Toyota Supra MK4", price: 60000, image: "Supra.jpg"}, 
   {name: "Koenigsegg Agera", price:2450000, image: "Agera.jpg"},
   {name: "Mclaren 720s", price: 300000, image: "720s.jpg"},
   {name: "Bugatti Chiron", price: 5900000, image: "Chiron.jpg"},
   {name: "Corvette Stingray", price: 115000, image: "Stingray.jpg"}, 
   {name: "Yamaha R6", price: 17000, image: "R6.jpg" },
   {name: "Yamaha R7", price: 9000, image: "R7.jpg"},
   {name: "BMW S10000rr", price: 18000, image: "s1000rr.jpg"},
   {name: "Ferrari 2012 California", price: 100000, image: "California.jpg"},
   {name: "Ferrari SF90", price: 500000, image: "SF90.jpg"},
   {name: "Ferrari LaFerrari", price: 1500000, image: "laferrari.jpg"},
   {name: "Lamborghini Revuelto", price: 670000, image: "Revuelto.jpg"},
   {name: "McLaren Senna", price: 3000000, image: "Senna.jpg"}, 
   {name: "McLaren 765LT", price: 800000, image: "765LT.jpg"},
   {name: "Ferrari SF90 Stradale", price: 530000, image: "Stradale.jpg"}
]

function inject(item) {
    const container = document.querySelector(".container");
    container.insertAdjacentHTML(
        "beforeend",
        `<div class="card" data-item="${item.name}">
            <h2 class="card-name">${item.name}</h2>
            <img
                class="card-img"
                src="img/${item.image}"
                alt=""
            >
            <p class="desc">${item.description}</p>
            <p class="price">$${item.price.toLocaleString()}</p>
            <button class="card-btn">Add To Cart</button>
        </div>`
    );
}
// Use forEach to display all the vehicles
array.forEach(function(item) {
    inject(item);
});
// Add event listener to the buttons
const buttons = document.querySelectorAll(".card-btn");
buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        const card = button.closest(".card");
        const name = card.getAttribute("data-item");
        addToCart(name);
    });
});
// Add items to cart
function addToCart(name) {
    const item = array.find(function(vehicle) {
        return vehicle.name === name;
    });
    let found = false;
    cart.forEach(function(vehicle) {
        if (vehicle.name === name) {
            vehicle.quantity++;
            found = true;
        }
    });
    if (found === false) {
        cart.push({
            name: item.name,
            price: item.price,
            quantity: 1
        });
    }
    updateCart();
}
// Update shopping cart
function updateCart() {
    const cartItems = document.querySelector("#cart-items");
    cartItems.innerHTML = "";
    let total = 0;
    let count = 0;
    cart.forEach(function(item) {
        total = total + item.price * item.quantity;
        count = count + item.quantity;
        cartItems.innerHTML += `
            <div class="cart-item">
                <p>
                    ${item.name} x ${item.quantity}
                    <br>
                    $${(item.price * item.quantity).toLocaleString()}
                </p>
                <button class="remove-btn"
                    data-name="${item.name}">
                    Remove
                </button>
            </div>
        `;
    });
    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }
    document.querySelector("#cart-count").textContent = count;
    document.querySelector("#cart-total").textContent =
        total.toLocaleString();

    // remove buttons
    const removeButtons = document.querySelectorAll(".remove-btn");
    removeButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            removeFromCart(button.getAttribute("data-name"));
        });
    });
}
// Remove items from cart
function removeFromCart(name) {
    cart = cart.filter(function(item) {
        return item.name !== name;
    });
    updateCart();
}
// Clear the shopping cart
document.querySelector("#clear-cart").addEventListener(
    "click",
    function() {
        cart = [];
        updateCart();
    }
);
// Scroll
document.querySelector("#cart-button").addEventListener(
    "click",
    function() {
        document.querySelector("#shopping-cart").scrollIntoView();
    }
   );

// filter
// filter
let priceFilter = document.getElementById("price-filter");


priceFilter.addEventListener("change", function() {
    let selectedPrice = priceFilter.value;


    let cards = document.querySelectorAll(".card");


    cards.forEach(function(card) {
        let price = Number(card.getAttribute("data-price"));


        if (selectedPrice == "all") {
            card.style.display = "block";
        }
        else if (selectedPrice === "under50000" && price < 50000) {
            card.style.display = "block";
        }
        else if (selectedPrice === "50000-100000" && price >= 50000 && price <= 100000) {
            card.style.display = "block";
        }
        else if (selectedPrice === "100000-500000" && price > 100000 && price <= 500000) {
            card.style.display = "block";
        }
        else if (selectedPrice === "500000-1000000" && price > 500000 && price <= 1000000) {
            card.style.display = "block";
        }
        else if (selectedPrice === "over1000000" && price > 1000000) {
            card.style.display = "block";
        }
        else {
            card.style.display = "none";
        }
    });
});



