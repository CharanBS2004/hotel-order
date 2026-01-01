const allMenuItems = {
  1: { id: 1, name: "Paneer Tikka", price: 299 },
  2: { id: 2, name: "Veg Biryani", price: 249 },
  3: { id: 3, name: "Dal Makhani", price: 199 },
  4: { id: 4, name: "Palak Paneer", price: 279 },
  5: { id: 5, name: "Mushroom Masala", price: 229 },
  6: { id: 6, name: "Veg Manchurian", price: 219 },
  7: { id: 7, name: "Aloo Gobi", price: 189 },
  8: { id: 8, name: "Chole Bhature", price: 179 },
  9: { id: 9, name: "Kadai Paneer", price: 289 },
  10: { id: 10, name: "Malai Kofta", price: 269 },
  11: { id: 11, name: "Chicken Tikka", price: 349 },
  12: { id: 12, name: "Butter Chicken", price: 379 },
  13: { id: 13, name: "Fish Curry", price: 399 },
  14: { id: 14, name: "Lamb Rogan Josh", price: 449 },
  15: { id: 15, name: "Prawn Masala", price: 429 },
  16: { id: 16, name: "Chicken Biryani", price: 329 },
  17: { id: 17, name: "Mutton Curry", price: 419 },
  18: { id: 18, name: "Tandoori Chicken", price: 359 },
  19: { id: 19, name: "Fish Fry", price: 369 },
  20: { id: 20, name: "Egg Curry", price: 179 },
}

function generateOrderNumber() {
  return Math.floor(100000 + Math.random() * 900000)
}

function loadOrderDetails() {
  const savedCart = localStorage.getItem("finalCart")

  if (!savedCart) {
    return []
  }

  const cart = JSON.parse(savedCart)
  return Object.entries(cart).map(([id, qty]) => {
    const item = allMenuItems[id]
    return {
      name: item.name,
      quantity: qty,
      price: item.price,
    }
  })
}

function renderOrderSummary() {
  const orderNumber = generateOrderNumber()
  const orderDetails = loadOrderDetails()

  document.getElementById("orderNumber").textContent = `#${orderNumber}`

  if (orderDetails.length > 0) {
    const totalAmount = orderDetails.reduce((sum, item) => sum + item.price * item.quantity, 0)

    const detailsHTML = orderDetails
      .map(
        (item) => `
      <div class="order-item">
        <span>${item.name} × ${item.quantity}</span>
        <span style="font-weight: 600;">₹${item.price * item.quantity}</span>
      </div>
    `,
      )
      .join("")

    document.getElementById("orderDetails").innerHTML = `
      <h3>Order Summary</h3>
      ${detailsHTML}
    `

    document.getElementById("totalAmount").textContent = `₹${totalAmount}`

    // Clear cart after displaying order
    localStorage.removeItem("cart")
    localStorage.removeItem("finalCart")
    localStorage.removeItem("category")
  }
}

// Initialize
renderOrderSummary()
