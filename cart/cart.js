// untuk ktika user dihalaman foods lalu klick halaman keranjang , jika pencet back tida langsung ke bagian halaman home tapi kehalaman foods dlu
const params = new URLSearchParams(window.location.search);
const from = params.get("from");

const backButton = document.getElementById("backButton");

if (from === "foods") {
  backButton.href = "/foods/foods.html";
} else {
  backButton.href = "/home/home.html";
}

// validasi
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer = document.getElementById("cart-section");
const totalContainer = document.getElementById("total-harga");

// untuk menampilkan nilai dari array of object
function renderCart() {
  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Keranjang masih kosong</p>";
    totalContainer.innerText = "Rp 0";
    return;
  }

  cart.forEach((item) => {
    const div = document.createElement("div");
    div.classList.add("menu-section");

    div.innerHTML = `
    <div class = "menu-item">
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
      </div>
    `;
    cartContainer.appendChild(div);
  });

  //untuk menghitung total pesanan user
  const total = cart.reduce((sum, item) => sum + item.Price * item.jumlah, 0);
  totalContainer.innerText = total.toLocaleString("id-ID", {
    style: "currency",
    currency: "IDR",
  });
}

// untuk menambah jumlah makanan yang ingin dipesan user
function tambahJumlah(id) {
  const item = cart.find((i) => i.id === id);
  if (item) {
    item.jumlah++;
    updateCart();
  }
}

// mengurangi jumlah pesanan user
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

// menghapus pesanan user apabila user ingin mengganti pesanan
function hapusItem(id) {
  cart = cart.filter((i) => i.id !== id);
  updateCart();
}

// meng update data terbaru pada halaman foods dilocal storage
function updateCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("keranjang masi kosong tida bsa melakukan checkout");
    return;
  }
}

function checkout() {
  let pesan = "Halo Pa/Ibu, saya ingin pesan:%0A";
  cart.forEach((item) => {
    pesan += `- ${item.Name} Rp ${item.Price} (x${item.jumlah})%0A`;
  });
  const total = cart.reduce((acc, item) => acc + item.Price * item.jumlah, 0);
  pesan += `%0ATotal: Rp ${total.toLocaleString()}`;

  window.open(`https://wa.me/6282266661582?text=${pesan}`, "_blank");
}

renderCart();
