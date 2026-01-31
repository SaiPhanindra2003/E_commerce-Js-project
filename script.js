// Product data
const products = [
  { id: 1, name: "T-Shirt", price: 499 },
  { id: 2, name: "Jeans", price: 999 },
  { id: 3, name: "Shoes", price: 1499 },
  { id: 4, name: "Cap", price: 299 }
];

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const totalEl = document.getElementById("total");

// Display products
function displayProducts(list) {
  productList.innerHTML = "";
  list.forEach(product => {
    productList.innerHTML += `
      <div class="product">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <button onclick="addToCart(${product.id})">
          Add to Cart
        </button>
      </div>
    `;
  });
}

// Add to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const item = cart.find(c => c.id === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  displayCart();
}

// Display cart
function displayCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;

    cartItems.innerHTML += `
      <div class="cart-item">
        <span>${item.name} (₹${item.price})</span>
        <div>
          <button onclick="updateQty(${item.id}, 1)">+</button>
          <button onclick="updateQty(${item.id}, -1)">-</button>
          <button onclick="removeItem(${item.id})">x</button>
        </div>
      </div>
    `;
  });

  totalEl.innerText = `Total: ₹${total}`;
}

// Update quantity
function updateQty(id, change) {
  cart = cart
    .map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + change }
        : item
    )
    .filter(item => item.quantity > 0);

  saveCart();
  displayCart();
}

// Remove item
function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  displayCart();
}

// Clear cart
function clearCart() {
  cart = [];
  saveCart();
  displayCart();
}

// Save to localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Search products
document.getElementById("search").addEventListener("input", function () {
  const value = this.value.toLowerCase();
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );
  displayProducts(filtered);
});

// Initial load
displayProducts(products);
displayCart();
