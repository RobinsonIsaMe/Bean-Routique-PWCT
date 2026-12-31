
// Get the saved shopping cart
function getCart() {
    return JSON.parse(localStorage.getItem("beanBoutiqueCart")) || [];
}

// Save the shopping cart
function saveCart(cart) {
    localStorage.setItem("beanBoutiqueCart", JSON.stringify(cart));
}

// Add a product to the cart
function addToCart(product) {
    let cart = getCart();

    let existingProduct = cart.find(
        item => item.id === product.id
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart(cart);

    alert(product.name + " has been added to your basket!");

    displayCart();
}

// Display the shopping cart
function displayCart() {
    const cartItems = document.getElementById("cartItems");

    // Only run this section on the Shopping Cart page
    if (!cartItems) return;

    let cart = getCart();

    const emptyCart = document.getElementById("emptyCart");
    const cartContent = document.getElementById("cartContent");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        emptyCart.style.display = "block";
        cartContent.style.display = "none";
        return;
    }

    emptyCart.style.display = "none";
    cartContent.style.display = "block";

    let subtotal = 0;

    cart.forEach(product => {
        let itemTotal = product.price * product.quantity;
        subtotal += itemTotal;

        const item = document.createElement("div");
        item.className = "cartItem";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const details = document.createElement("div");
        details.className = "cartItemDetails";

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent =
            "MMK " + product.price.toLocaleString() + " each";

        const itemTotalText = document.createElement("p");
        itemTotalText.textContent =
            "Total: MMK " + itemTotal.toLocaleString();

        details.append(name, price, itemTotalText);

        const controls = document.createElement("div");
        controls.className = "cartControls";

        const decreaseButton = document.createElement("button");
        decreaseButton.textContent = "−";
        decreaseButton.setAttribute("aria-label", "Decrease quantity");
        decreaseButton.addEventListener("click", () => {
            changeQuantity(product.id, -1);
        });

        const quantity = document.createElement("span");
        quantity.textContent = product.quantity;

        const increaseButton = document.createElement("button");
        increaseButton.textContent = "+";
        increaseButton.setAttribute("aria-label", "Increase quantity");
        increaseButton.addEventListener("click", () => {
            changeQuantity(product.id, 1);
        });

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.className = "removeButton";
        removeButton.addEventListener("click", () => {
            removeFromCart(product.id);
        });

        controls.append(
            decreaseButton,
            quantity,
            increaseButton,
            removeButton
        );

        item.append(image, details, controls);
        cartItems.appendChild(item);
    });

    // Update the order summary
    document.getElementById("cartSubtotal").textContent =
        "MMK " + subtotal.toLocaleString();

    document.getElementById("cartTotal").textContent =
        "MMK " + subtotal.toLocaleString();
}

// Change product quantity
function changeQuantity(productId, amount) {
    let cart = getCart();

    let product = cart.find(item => item.id === productId);

    if (product) {
        product.quantity += amount;

        if (product.quantity <= 0) {
            cart = cart.filter(item => item.id !== productId);
        }
    }

    saveCart(cart);
    displayCart();
}

// Remove a product
function removeFromCart(productId) {
    let cart = getCart();

    cart = cart.filter(item => item.id !== productId);

    saveCart(cart);
    displayCart();
}

// Add-to-cart button event listeners
document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll(".addToCartButton").forEach(button => {
        button.addEventListener("click", function () {

            const product = {
                id: this.dataset.id,
                name: this.dataset.name,
                price: Number(this.dataset.price),
                image: this.dataset.image
            };

            addToCart(product);
        });
    });

    displayCart();

    // Demonstration checkout
    const checkoutButton = document.getElementById("checkoutButton");

    if (checkoutButton) {
        checkoutButton.addEventListener("click", function () {
            alert(
                "Thank you for shopping at Bean Boutique! " +
                "Checkout is currently a demonstration. " +
                "No payment has been processed."
            );
        });
    }
});
