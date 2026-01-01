function generateQRCode() {
  const url = window.location.origin + "/category.html"
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(url)}`

  document.getElementById("orderUrl").textContent = url
  document.getElementById("qrImage").src = qrUrl
}

function downloadQR() {
  const qrUrl = document.getElementById("qrImage").src
  const link = document.createElement("a")
  link.href = qrUrl
  link.download = "hotel-order-qr-code.png"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

// Initialize
generateQRCode()
