// ===== Cart Counter Function =====
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartCount = document.getElementById("cartCount");
  if (cartCount) {
    let totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalQty;
  }
}

// ===== Add to Cart =====
document.addEventListener("DOMContentLoaded", () => {
  const addToCartButtons = document.querySelectorAll(".add-to-cart");

  addToCartButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const productCard = btn.closest(".product-card");
      const product = {
        name: productCard.dataset.name,
        price: parseFloat(productCard.dataset.price),
        img: productCard.dataset.img,
        quantity: 1
      };

      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      // If already in cart, increase quantity
      const existing = cart.find(item => item.name === product.name);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push(product);
      }

      localStorage.setItem("cart", JSON.stringify(cart));

      // 🔥 Update counter instantly
      updateCartCount();

      alert(`${product.name} added to cart!`);
    });
  });

  // Run once on page load
  updateCartCount();
});

// ===== Show Cart on cart.html =====
if (document.getElementById("cartItems")) {
  const cartItemsDiv = document.getElementById("cartItems");
  const cartTotalSpan = document.getElementById("cartTotal");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function renderCart() {
    cartItemsDiv.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
      total += item.price * item.quantity;

      const div = document.createElement("div");
      div.classList.add("cart-item");
div.innerHTML = `
  <img src="${item.img}" alt="${item.name}">
  <h4>${item.name}</h4>
  <p class="price">$${item.price}</p>
  <div class="quantity-control">
    <button onclick="decreaseQty(${index})">-</button>
    <span>${item.quantity}</span>
    <button onclick="increaseQty(${index})">+</button>
  </div>
  <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
`;

      cartItemsDiv.appendChild(div);
    });

    cartTotalSpan.textContent = total.toFixed(2);

    // 🔥 Update counter here too
    updateCartCount();
  }

  renderCart();

  window.removeItem = function(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  };
}

// Increase Quantity
window.increaseQty = function(index) {
  cart[index].quantity += 1;
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
};

// Decrease Quantity
window.decreaseQty = function(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  } else {
    // If quantity = 1, remove item
    cart.splice(index, 1);
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
};


updateCartCount();


// ========== Checkout Form ==========
if (document.getElementById("checkoutForm")) {
  const checkoutForm = document.getElementById("checkoutForm");

  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const address = document.getElementById("address").value.trim();
    const payment = document.getElementById("payment").value;

    if (!cart.length) {
      alert("Your cart is empty! Please add items before checkout.");
      return;
    }

    // For now, just show confirmation
    alert(`Thank you ${name}! 🎉
Your order has been placed.
We will deliver to: ${address}
Payment Method: ${payment.toUpperCase()}`);

    // Clear cart after order
    localStorage.removeItem("cart");
    cart = [];
    renderCart();
    checkoutForm.reset();
  });
}
