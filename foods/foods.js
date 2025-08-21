const Produks = [
  {
    Image: "/images/ayam-katsu-nasi.png",
    id: 1,
    Name: "Nasi Ayam Katsu",
    Price: 15000,
  },
  {
    Image: "/images/ceker-nasi.png",
    id: 2,
    Name: "Nasi Ceker Merecon",
    Price: 15000,
  },
  {
    Image: "/images/ceker-nasi.png",
    id: 3,
    Name: "Nasi Ceker Merecon",
    Price: 15000,
  },
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("produk-section");

function renderMenu() {
  container.innerHTML = "";

  Produks.forEach(function (item) {
    const div = document.createElement("div");
    div.classList.add("menu-section");

    div.innerHTML = `
      <div class="menu-item">
        <img src="${item.Image}" alt="${
      item.Name
    }" style="width:150px;height:auto;" />
        <h3>${item.Name}</h3>
        <p>Harga: ${item.Price.toLocaleString("id-ID", {
          style: "currency",
          currency: "IDR",
        })}</p>
        <button onclick="tambahKeKeranjang(${item.id})">Add To Cart</button>
      </div>
    `;
    container.appendChild(div);
  });
}

function tambahKeKeranjang(id) {
  const makanan = Produks.find((m) => m.id === id);
  const item = cart.find((i) => i.id === id);

  if (item) {
    item.jumlah += 1;
  } else {
    cart.push({ ...makanan, jumlah: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${makanan.Name} berhasil ditambahkan ke keranjang!`);
}

renderMenu();
