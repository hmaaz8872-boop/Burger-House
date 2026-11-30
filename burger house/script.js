var cart = [];

var cartButton = document.getElementById("cartButton");
var cartPanel = document.getElementById("cartPanel");
var cartOverlay = document.getElementById("cartOverlay");
var closeCart = document.getElementById("closeCart");
var cartItems = document.getElementById("cartItems");
var cartCount = document.getElementById("cartCount");
var cartTotal = document.getElementById("cartTotal");
var checkoutButton = document.getElementById("checkoutButton");
var toast = document.getElementById("toast");

function openCart() {
    cartPanel.classList.add("open");
    cartOverlay.classList.add("open");
}

function closeCartPanel() {
    cartPanel.classList.remove("open");
    cartOverlay.classList.remove("open");
}

cartButton.onclick = openCart;
closeCart.onclick = closeCartPanel;
cartOverlay.onclick = closeCartPanel;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(function () {
        toast.classList.remove("show");
    }, 1800);
}

function addToCart(name, price) {
    var found = false;

    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart[i].quantity = cart[i].quantity + 1;
            found = true;
        }
    }

    if (!found) {
        cart.push({
            name: name,
            price: Number(price),
            quantity: 1
        });
    }

    updateCart();
    showToast(name + " added to cart");
}

function updateCart() {
    var count = 0;
    var total = 0;
    var html = "";

    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        count = count + item.quantity;
        total = total + item.price * item.quantity;

        html += '<div class="cart-item">';
        html += "<div><h4>" + item.name + "</h4>";
        html += "<p>Rs. " + item.price + "</p></div>";
        html += '<div class="quantity">';
        html += '<button type="button" onclick="changeQuantity(' + i + ', -1)">-</button>';
        html += "<strong>" + item.quantity + "</strong>";
        html += '<button type="button" onclick="changeQuantity(' + i + ', 1)">+</button>';
        html += "</div></div>";
    }

    cartCount.textContent = count;
    cartTotal.textContent = "Rs. " + total;

    if (cart.length === 0) {
        html = '<p class="empty-cart">Your cart is empty.</p>';
    }

    cartItems.innerHTML = html;
}

function changeQuantity(index, amount) {
    cart[index].quantity = cart[index].quantity + amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

var addButtons = document.querySelectorAll(".add-button, .offer-button");
for (var i = 0; i < addButtons.length; i++) {
    addButtons[i].onclick = function () {
        addToCart(this.dataset.name, this.dataset.price);
    };
}

var filterButtons = document.querySelectorAll(".filter-button");
var foodCards = document.querySelectorAll(".food-card");

for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].onclick = function () {
        var category = this.dataset.category;

        for (var j = 0; j < filterButtons.length; j++) {
            filterButtons[j].classList.remove("active");
        }
        this.classList.add("active");

        for (var k = 0; k < foodCards.length; k++) {
            if (category === "all" || foodCards[k].dataset.category === category) {
                foodCards[k].classList.remove("hidden");
            } else {
                foodCards[k].classList.add("hidden");
            }
        }
    };
}

var menuToggle = document.getElementById("menuToggle");
var navLinks = document.getElementById("navLinks");

menuToggle.onclick = function () {
    navLinks.classList.toggle("open");
};

var navItems = document.querySelectorAll(".links a");
for (var i = 0; i < navItems.length; i++) {
    navItems[i].onclick = function () {
        navLinks.classList.remove("open");
    };
}

checkoutButton.onclick = function () {
    if (cart.length === 0) {
        showToast("Your cart is empty");
    } else {
        showToast("Order placed successfully!");
        cart = [];
        updateCart();
        closeCartPanel();
    }
};
