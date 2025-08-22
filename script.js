// ============================
// Troli Belian - The Kopi Cart
// ============================
let cart = [];
let total = 0;

// Tambah produk ke troli
function addToCart(productName, price) {
  cart.push({ name: productName, price: price });
  total += price;
  updateCart();
}

// Update paparan troli
function updateCart() {
  const cartList = document.getElementById("cart");
  const totalDisplay = document.getElementById("total");
  cartList.innerHTML = "";

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - RM${item.price}`;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "❌";
    removeBtn.className = "remove-btn";
    removeBtn.onclick = () => removeFromCart(index);

    li.appendChild(removeBtn);
    cartList.appendChild(li);
  });

  totalDisplay.textContent = `Jumlah: RM${total}`;
}

// Buang item dari troli
function removeFromCart(index) {
  total -= cart[index].price;
  cart.splice(index, 1);
  updateCart();
}

// Show/Hide form checkout
function toggleCheckout() {
  const form = document.getElementById("checkoutForm");
  form.style.display = (form.style.display === "none") ? "block" : "none";
}

// Hantar order ke WhatsApp
function submitOrder() {
  const name = document.getElementById("nama").value.trim();
  const phone = document.getElementById("telefon").value.trim();
  const address = document.getElementById("alamat").value.trim();

  if (!name || !phone || !address || cart.length === 0) {
    alert("⚠️ Sila lengkapkan maklumat & pastikan troli tidak kosong!");
    return;
  }

  // Ringkasan order
  let orderSummary = "🧾 Order Baru:\n";
  cart.forEach(item => {
    orderSummary += `- ${item.name} (RM${item.price})\n`;
  });
  orderSummary += `\nJumlah: RM${total}`;
  orderSummary += `\n\n👤 Nama: ${name}\n📞 Telefon: ${phone}\n📍 Alamat: ${address}`;

  // ✅ Ubah nombor WhatsApp seller di sini
  const sellerPhone = "60189558003"; 
  const waUrl = `https://wa.me/${sellerPhone}?text=${encodeURIComponent(orderSummary)}`;

  // Buka WhatsApp
  window.open(waUrl, "_blank");

  // Reset selepas submit
  cart = [];
  total = 0;
  updateCart();
  document.getElementById("checkoutForm").reset();
  document.getElementById("checkoutForm").style.display = "none";
}
