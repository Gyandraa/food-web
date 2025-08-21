// untuk halaman keranjang jka user back tda langsung ke home tpi ke halaman foods dlu
const params = new URLSearchParams(window.location.search);
const from = params.get("from");

const backButton = document.getElementById("backButton");

if (from === "foods") {
  backButton.href = "/foods/foods.html";
} else {
  backButton.href = "/home/home.html";
}

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer = document.getElementById("cart-section");
const totalContainer = document.getElementById("total-harga");

function renderCart() {
  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Keranjang masih kosong</p>";
    totalContainer.innerText = "Rp 0";
    return;
  }

  cart.forEach((item) => {
    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <img src="${item.Image}" alt="${
      item.Name
    }" style="width:80px;height:auto;" />
      <h4>${item.Name}</h4>
      <p>Harga: ${item.Price.toLocaleString("id-ID", {
        style: "currency",
        currency: "IDR",
      })}</p>
      <p>Jumlah: ${item.jumlah}</p>
      <button onclick="tambahJumlah(${item.id})">+</button>
      <button onclick="kurangJumlah(${item.id})">-</button>
      <button onclick="hapusItem(${item.id})">Hapus</button>
    `;
    cartContainer.appendChild(div);
  });

  const total = cart.reduce((sum, item) => sum + item.Price * item.jumlah, 0);
  totalContainer.innerText = total.toLocaleString("id-ID", {
    style: "currency",
    currency: "IDR",
  });
}

function tambahJumlah(id) {
  const item = cart.find((i) => i.id === id);
  if (item) {
    item.jumlah++;
    updateCart();
  }
}

function kurangJumlah(id) {
  const item = cart.find((i) => i.id === id);
  if (item) {
    item.jumlah--;
    if (item.jumlah <= 0) {
      cart = cart.filter((i) => i.id !== id);
    }
    updateCart();
  }
}

function hapusItem(id) {
  cart = cart.filter((i) => i.id !== id);
  updateCart();
}

function updateCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

renderCart();
