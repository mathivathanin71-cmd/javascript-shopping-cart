
// Product data stored in JavaScript objects
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "🎧",
        description: "High-quality wireless sound"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        image: "⌚",
        description: "Track your daily activities"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1999,
        image: "👟",
        description: "Comfortable everyday shoes"
    },
    {
        id: 4,
        name: "Backpack",
        price: 999,
        image: "🎒",
        description: "Stylish travel backpack"
    },
    {
        id: 5,
        name: "Camera",
        price: 4999,
        image: "📷",
        description: "Capture beautiful moments"
    },
    {
        id: 6,
        name: "Sunglasses",
        price: 799,
        image: "🕶️",
        description: "Modern stylish sunglasses"
    }
];

// Cart state
let cart = [];

// DOM elements
const productContainer =
    document.getElementById("productContainer");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const cartTotal =
    document.getElementById("cartTotal");

const checkoutBtn =
    document.getElementById("checkoutBtn");

const checkoutModal =
    document.getElementById("checkoutModal");

// Format price
function formatPrice(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);
}

// Display products dynamically
function displayProducts() {
    productContainer.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");

        card.className = "product-card";

        const image = document.createElement("div");
        image.className = "product-image";
        image.textContent = product.image;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const description = document.createElement("p");
        description.textContent = product.description;

        const price = document.createElement("div");
        price.className = "price";
        price.textContent = formatPrice(product.price);

        const button = document.createElement("button");
        button.textContent = "Add to Cart";

        button.addEventListener("click", () => {
            addToCart(product.id);
        });

        card.append(image, name, description, price, button);

        productContainer.appendChild(card);
    });
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(
        item => item.id === productId
    );

    if (!product) return;

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    updateCart();
}

// Change product quantity
function changeQuantity(productId, amount) {
    const item = cart.find(
        product => product.id === productId
    );

    if (!item) return;

    item.quantity += amount;

    // Remove item if quantity becomes zero
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    updateCart();
}

// Remove product
function removeFromCart(productId) {
    cart = cart.filter(
        item => item.id !== productId
    );

    updateCart();
}

// Calculate total items
function calculateCartCount() {
    return cart.reduce(
        (total, item) => total + item.quantity,
        0
    );
}

// Calculate total price
function calculateTotal() {
    return cart.reduce(
        (total, item) =>
            total + item.price * item.quantity,
        0
    );
}

// Update shopping cart
function updateCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty";
        emptyMessage.textContent = "Your cart is empty!";
        cartItems.appendChild(emptyMessage);
    }

    cart.forEach(item => {
        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const name = document.createElement("strong");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = formatPrice(item.price);

        info.append(name, price);

        const quantity = document.createElement("div");
        quantity.className = "quantity";

        const minus = document.createElement("button");
        minus.textContent = "-";
        minus.setAttribute("aria-label", "Decrease quantity");
        minus.addEventListener("click", () => {
            changeQuantity(item.id, -1);
        });

        const count = document.createElement("span");
        count.textContent = item.quantity;

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.setAttribute("aria-label", "Increase quantity");
        plus.addEventListener("click", () => {
            changeQuantity(item.id, 1);
        });

        quantity.append(minus, count, plus);

        const subtotal = document.createElement("strong");
        subtotal.textContent = formatPrice(
            item.price * item.quantity
        );

        const remove = document.createElement("button");
        remove.className = "remove-btn";
        remove.textContent = "Remove";
        remove.addEventListener("click", () => {
            removeFromCart(item.id);
        });

        cartItem.append(
            info,
            quantity,
            subtotal,
            remove
        );

        cartItems.appendChild(cartItem);
    });

    // Update cart count and total
    cartCount.textContent = calculateCartCount();

    cartTotal.textContent = formatPrice(calculateTotal());

    // Disable checkout if cart is empty
    checkoutBtn.disabled = cart.length === 0;
}

// Open checkout modal
function openCheckout() {
    if (cart.length === 0) return;

    const summaryItems =
        document.getElementById("summaryItems");

    summaryItems.innerHTML = "";

    cart.forEach(item => {
        const row = document.createElement("div");
        row.className = "summary-item";

        const itemName = document.createElement("span");
        itemName.textContent =
            `${item.name} × ${item.quantity}`;

        const itemPrice = document.createElement("strong");
        itemPrice.textContent = formatPrice(
            item.price * item.quantity
        );

        row.append(itemName, itemPrice);
        summaryItems.appendChild(row);
    });

    document.getElementById("summaryTotal").textContent =
        formatPrice(calculateTotal());

    checkoutModal.classList.remove("hidden");
}

// Close modal
function closeCheckout() {
    checkoutModal.classList.add("hidden");
}

// Event listeners
checkoutBtn.addEventListener("click", openCheckout);

document.getElementById("closeModal")
    .addEventListener("click", closeCheckout);

// Close when clicking outside modal
checkoutModal.addEventListener("click", event => {
    if (event.target === checkoutModal) {
        closeCheckout();
    }
});

// Demo confirmation
document.getElementById("confirmBtn")
    .addEventListener("click", () => {
        alert("Your demo order has been confirmed!");

        cart = [];
        updateCart();
        closeCheckout();
    });

// Initial rendering
displayProducts();
updateCart();



function calculateTotal() {
    return cart.reduce(
        (total, item) =>
            total + item.price * item.quantity,
        0
    );
}