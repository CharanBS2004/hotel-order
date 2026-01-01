const menuItems = {
  veg: [
    { id: 1, name: "Paneer Tikka", price: 299, description: "Grilled cottage cheese with spices" },
    { id: 2, name: "Veg Biryani", price: 249, description: "Aromatic rice with mixed vegetables" },
    { id: 3, name: "Dal Makhani", price: 199, description: "Creamy black lentils with butter" },
    { id: 4, name: "Palak Paneer", price: 279, description: "Spinach curry with cottage cheese" },
    { id: 5, name: "Mushroom Masala", price: 229, description: "Spiced mushroom curry" },
    { id: 6, name: "Veg Manchurian", price: 219, description: "Crispy veggie balls in tangy sauce" },
    { id: 7, name: "Aloo Gobi", price: 189, description: "Potato and cauliflower curry" },
    { id: 8, name: "Chole Bhature", price: 179, description: "Spicy chickpea curry with fried bread" },
    { id: 9, name: "Kadai Paneer", price: 289, description: "Cottage cheese in tomato-onion gravy" },
    { id: 10, name: "Malai Kofta", price: 269, description: "Soft veggie dumplings in creamy gravy" },
  ],
  nonveg: [
    { id: 11, name: "Chicken Tikka", price: 349, description: "Tandoori grilled chicken chunks" },
    { id: 12, name: "Butter Chicken", price: 379, description: "Creamy tomato-based chicken curry" },
    { id: 13, name: "Fish Curry", price: 399, description: "Fresh fish in coastal spices" },
    { id: 14, name: "Lamb Rogan Josh", price: 449, description: "Slow-cooked lamb in aromatic gravy" },
    { id: 15, name: "Prawn Masala", price: 429, description: "Spicy prawns in rich sauce" },
    { id: 16, name: "Chicken Biryani", price: 329, description: "Fragrant rice layered with chicken" },
    { id: 17, name: "Mutton Curry", price: 419, description: "Tender mutton in traditional curry" },
    { id: 18, name: "Tandoori Chicken", price: 359, description: "Classic clay oven roasted chicken" },
    { id: 19, name: "Fish Fry", price: 369, description: "Crispy fried fish fillets with spices" },
    { id: 20, name: "Egg Curry", price: 179, description: "Boiled eggs in rich onion-tomato gravy" },
  ],
}

let cart = {}
let category = ""

function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search)
  return urlParams.get(param)
}

function loadCart() {
  const savedCart = localStorage.getItem("cart")
  if (savedCart) {
    cart = JSON.parse(savedCart)
  }
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart))
}

function updateCartDisplay() {
  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0)
  document.getElementById("cartCount").textContent = totalItems
  document.getElementById("totalItems").textContent = totalItems

  const cartBadge = document.getElementById("cartBadge")
  const proceedBtn = document.getElementById("proceedBtn")

  if (totalItems > 0) {
    cartBadge.style.display = "flex"
    proceedBtn.disabled = false
  } else {
    cartBadge.style.display = "none"
    proceedBtn.disabled = true
  }
}

function addToCart(id) {
  if (!cart[id]) {
    cart[id] = 0
  }
  cart[id]++
  saveCart()
  updateCartDisplay()
  renderMenuItems()
}

function removeFromCart(id) {
  if (cart[id] > 1) {
    cart[id]--
  } else {
    delete cart[id]
  }
  saveCart()
  updateCartDisplay()
  renderMenuItems()
}

function renderMenuItems() {
  const container = document.getElementById("menuItems")
  const items = menuItems[category] || []

  container.innerHTML = items
    .map((item) => {
      const quantity = cart[item.id] || 0

      return `
      <div class="menu-item">
        <div class="item-info">
          <h3>${item.name}</h3>
          <p class="item-desc">${item.description}</p>
          <p class="item-price">₹${item.price}</p>
        </div>
        <div class="quantity-controls">
          ${
            quantity > 0
              ? `
            <button class="btn btn-outline btn-icon" onclick="removeFromCart(${item.id})">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>
            <span class="quantity-display">${quantity}</span>
            <button class="btn btn-outline btn-icon" onclick="addToCart(${item.id})">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>
          `
              : `
            <button class="btn btn-primary" style="width: 100%;" onclick="addToCart(${item.id})">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Add to Order
            </button>
          `
          }
        </div>
      </div>
    `
    })
    .join("")
}

function proceedToConfirm() {
  localStorage.setItem("cart", JSON.stringify(cart))
  localStorage.setItem("category", category)
  window.location.href = "confirm.html"
}

// Initialize
category = getQueryParam("category") || "veg"
document.getElementById("categoryTitle").textContent = category === "veg" ? "Vegetarian Menu" : "Non-Vegetarian Menu"

loadCart()
updateCartDisplay()
renderMenuItems()
