const allMenuItems = {
  1: { id: 1, name: "Paneer Tikka", price: 299, category: "veg" },
  2: { id: 2, name: "Veg Biryani", price: 249, category: "veg" },
  3: { id: 3, name: "Dal Makhani", price: 199, category: "veg" },
  4: { id: 4, name: "Palak Paneer", price: 279, category: "veg" },
  5: { id: 5, name: "Mushroom Masala", price: 229, category: "veg" },
  6: { id: 6, name: "Veg Manchurian", price: 219, category: "veg" },
  7: { id: 7, name: "Aloo Gobi", price: 189, category: "veg" },
  8: { id: 8, name: "Chole Bhature", price: 179, category: "veg" },
  9: { id: 9, name: "Kadai Paneer", price: 289, category: "veg" },
  10: { id: 10, name: "Malai Kofta", price: 269, category: "veg" },
  11: { id: 11, name: "Chicken Tikka", price: 349, category: "nonveg" },
  12: { id: 12, name: "Butter Chicken", price: 379, category: "nonveg" },
  13: { id: 13, name: "Fish Curry", price: 399, category: "nonveg" },
  14: { id: 14, name: "Lamb Rogan Josh", price: 449, category: "nonveg" },
  15: { id: 15, name: "Prawn Masala", price: 429, category: "nonveg" },
  16: { id: 16, name: "Chicken Biryani", price: 329, category: "nonveg" },
  17: { id: 17, name: "Mutton Curry", price: 419, category: "nonveg" },
  18: { id: 18, name: "Tandoori Chicken", price: 359, category: "nonveg" },
  19: { id: 19, name: "Fish Fry", price: 369, category: "nonveg" },
  20: { id: 20, name: "Egg Curry", price: 179, category: "nonveg" },
}

let cart = {}
let category = ""

function loadData() {
  const savedCart = localStorage.getItem("cart")
  const savedCategory = localStorage.getItem("category")

  if (savedCart) cart = JSON.parse(savedCart)
  if (savedCategory) category = savedCategory
}

function updateQuantity(id, change) {
  const newQty = (cart[id] || 0) + change

  if (newQty <= 0) {
    delete cart[id]
  } else {
    cart[id] = newQty
  }

  renderCart()
}

function removeItem(id) {
  delete cart[id]
  renderCart()
}

function calculateTotal() {
  return Object.entries(cart).reduce((total, [id, qty]) => {
    const item = allMenuItems[id]
    return total + (item?.price || 0) * qty
  }, 0)
}

function renderCart() {
  const cartContent = document.getElementById("cartContent")
  const actionButtons = document.getElementById("actionButtons")
  const cartItems = Object.entries(cart).map(([id, qty]) => ({
    ...allMenuItems[id],
    quantity: qty,
  }))

  if (cartItems.length === 0) {
    cartContent.innerHTML = `
      <div class="empty-cart">
        <p class="empty-message">Your cart is empty</p>
        <a href="category.html" class="btn btn-primary">Start Ordering</a>
      </div>
    `
    actionButtons.style.display = "none"
    return
  }

  actionButtons.style.display = "flex"
  document.getElementById("backToMenuBtn").href = `menu.html?category=${category}`

  const itemsHTML = cartItems
    .map(
      (item) => `
    <div class="cart-item">
      <div class="cart-item-content">
        <div class="cart-item-info">
          <h3>${item.name}</h3>
          <p class="cart-item-price">₹${item.price} each</p>
        </div>
        <div class="cart-item-actions">
          <div class="quantity-controls" style="max-width: 180px;">
            <button class="btn btn-outline btn-icon" onclick="updateQuantity(${item.id}, -1)">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>
            <span class="quantity-display">${item.quantity}</span>
            <button class="btn btn-outline btn-icon" onclick="updateQuantity(${item.id}, 1)">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>
          </div>
          <div class="cart-item-total">₹${item.price * item.quantity}</div>
          <button class="btn btn-destructive btn-icon" onclick="removeItem(${item.id})">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `,
    )
    .join("")

  cartContent.innerHTML = `
    <div>
      ${itemsHTML}
    </div>
    <div class="total-card">
      <div class="total-row">
        <span>Total Amount</span>
        <span>₹${calculateTotal()}</span>
      </div>
    </div>
  `
}

function confirmOrder() {
  localStorage.setItem("finalCart", JSON.stringify(cart))
  window.location.href = "success.html"
}

// Initialize
loadData()
renderCart()
