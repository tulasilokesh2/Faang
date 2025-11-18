// const apiURL = "https://furniture-api.fly.dev/v1/products?category=chair&limit=20";

// const productsContainer = document.getElementById('products');
// const cartItemsContainer = document.getElementById('cart-items');
// const cartCount = document.getElementById('cart-count');
// const totalPriceEl = document.getElementById('total');
// const cartSection = document.getElementById("cart");
// const logo = document.getElementById("avatar");

// logo.addEventListener("click", () => {
//   productsContainer.style.display = "grid";
//   cartSection.style.display = "none";
// });

// let cart = [];

// // Fetch products and render them
// fetch(apiURL)
//   .then(response => response.json())
//   .then(data => renderProducts(data));

// function renderProducts(products) {
//   productsContainer.innerHTML = '';
//   products.data.forEach(product => {
//     const div = document.createElement('div');
//     div.className = 'product';
//     div.innerHTML = `
//       <img src="${product.image_path}" alt="${product.title}" />
//       <h3>${product.name}</h3>
//       <p>$${product.price.toFixed(2)}</p>
//       <button onclick='addToCart(${JSON.stringify(product)})'>Add to Cart</button>
//     `; 
//     productsContainer.appendChild(div);
//   });
// }

// document.getElementById("cart-link").addEventListener("click", () => {
//   cartSection.style.display = "block";
//   productsContainer.style.display = "none";
// });

// productsContainer.style.display = "grid";
// cartSection.style.display = "none";

// // ✅ Updated: Add to Cart
// function addToCart(product) {
//   const existingItem = cart.find(item => item.id === product.id);
//   if (existingItem) {
//     existingItem.quantity += 1;
//   } else {
//     cart.push({ ...product, quantity: 1 });
//   }
//   updateCart();
// }

// // ✅ Updated: Update Cart
// function updateCart() {
//   cartItemsContainer.innerHTML = '';
//   let total = 0;

//   cart.forEach((item, index) => {
//     total += item.price * item.quantity;

//     const card = document.createElement('div');
//     card.className = 'cart-item-card';

//     card.innerHTML = `
//       <img src="${item.image_path}" alt="${item.name}" class="cart-img"/>
//       <div class="cart-details">
//         <h4>${item.name}</h4>
//         <p>Price: $${item.price.toFixed(2)}</p>
//         <div class="quantity-controls">
//           <button class="qty-btn" onclick="changeQuantity(${index}, -1)">-</button>
//           <span>${item.quantity}</span>
//           <button class="qty-btn" onclick="changeQuantity(${index}, 1)">+</button>
//         </div>
//         <p>Subtotal: $${(item.price * item.quantity).toFixed(2)}</p>
//         <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
//       </div>
//     `;

//     cartItemsContainer.appendChild(card);
//   });

//   cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
//   totalPriceEl.textContent = total.toFixed(2);
// }

// // ✅ NEW: Change Quantity
// function changeQuantity(index, amount) {
//   if (cart[index].quantity + amount <= 0) {
//     cart.splice(index, 1);
//   } else {
//     cart[index].quantity += amount;
//   }
//   updateCart();
// }

// // ✅ Updated: Remove from Cart
// function removeFromCart(index) {
//   cart.splice(index, 1);
//   updateCart();
// }



const apiURL = "https://furniture-api.fly.dev/v1/products?category=chair&limit=20";

const productsContainer = document.getElementById('products');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const totalPriceEl = document.getElementById('total');
const cartSection = document.getElementById("cart");
const logo = document.getElementById("avatar");

logo.addEventListener("click", () => {
  productsContainer.style.display = "grid";
  cartSection.style.display = "none";
});

// Load cart from localStorage or start with empty array
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Fetch products and render them
fetch(apiURL)
  .then(response => response.json())
  .then(data => renderProducts(data));

function renderProducts(products) {
  productsContainer.innerHTML = '';
  products.data.forEach(product => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <img src="${product.image_path}" alt="${product.title}" />
      <h3>${product.name}</h3>
      <p>$${product.price.toFixed(2)}</p>
    `; 
    productsContainer.appendChild(div);
  });
}

document.getElementById("cart-link").addEventListener("click", () => {
  cartSection.style.display = "block";
  productsContainer.style.display = "none";
});

productsContainer.style.display = "grid";
cartSection.style.display = "none";

// Add to Cart
function addToCart(product) {
  const existingItem = cart.find(item => item.id === product.id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart();
  updateCart();
}

// Update Cart display and localStorage
function updateCart() {
  cartItemsContainer.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    const card = document.createElement('div');
    card.className = 'cart-item-card';

    card.innerHTML = `
      <img src="${item.image_path}" alt="${item.name}" class="cart-img"/>
      <div class="cart-details">
        <h4>${item.name}</h4>
        <p>Price: $${item.price.toFixed(2)}</p>
        <div class="quantity-controls">
          <button class="qty-btn" onclick="changeQuantity(${index}, -1)">-</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" onclick="changeQuantity(${index}, 1)">+</button>
        </div>
        <p>Subtotal: $${(item.price * item.quantity).toFixed(2)}</p>
        <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;

    cartItemsContainer.appendChild(card);
  });

  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  totalPriceEl.textContent = total.toFixed(2);
}

// Change Quantity in cart and save
function changeQuantity(index, amount) {
  if (cart[index].quantity + amount <= 0) {
    cart.splice(index, 1);
  } else {
    cart[index].quantity += amount;
  }
  saveCart();
  updateCart();
}

// Remove item from cart and save
function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCart();
}

// Save cart to localStorage
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

updateCart();

