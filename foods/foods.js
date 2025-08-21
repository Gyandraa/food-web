const Produks = [
  {
    Image: "/images/ayam-katsu-nasi.png",
    id: 1,
    Name: "Nasi Ayam Katsu",
    Price: 15000,
  },
  {
    Image: "/images/ayam-penyet.png",
    id: 2,
    Name: "Ayam Penyet + Nasi",
    Price: 15000,
  },
  {
    Image: "/images/ceker-nasi.png",
    id: 3,
    Name: "Nasi Ceker Merecon",
    Price: 15000,
  },
  {
    Image: "/images/chicken-wings-nasi.png",
    id: 4,
    Name: "Nasi Chicken Wings",
    Price: 15000,
  },
  // {
  //   Image: "/images/eslemonade-bluesoda.jpg",
  //   id: 5,
  //   Name: "Es Lemonade Bluesoda",
  //   Price: 8000,
  // },
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("produk-section");

function showToast() {
  const toast = document.getElementById("toast");
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000); // hilang setelah 3 detik
}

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
  showToast();
}

renderMenu();
