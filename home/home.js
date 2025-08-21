const menuFavorit = [
  {
    Image: "/images/ayam-katsu-nasi.png",
    id: 1,
    Name: "Nasi Ayam Katsu",
    Price: 15000,
  },

  {
    Image: "/images/ayamgoreng-nasi.png",
    id: 2,
    Name: "Nasi Ayam Goreng",
    Price: 15000,
  },

  {
    Image: "/images/ceker-nasi.png",
    id: 3,
    Name: "Nasi Ceker Merecon",
    Price: 15000,
  },
];

// Ambil cart dari localStorage atau bikin array kosong
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const menu = document.getElementById("menu-list");

function showToast() {
  const toast = document.getElementById("toast");
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000); // hilang setelah 3 detik
}

function renderMenu() {
  menu.innerHTML = "";
  menuFavorit.forEach(function (item) {
    const div = document.createElement("div");
    div.innerHTML = `
  <div class = "favorite-section ">
  <div class = "menu-favorite">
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
    </div>
  `;
    menu.appendChild(div);
  });
}

function tambahKeKeranjang(id) {
  const makanan = menuFavorit.find((m) => m.id === id);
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

const slider = document.querySelector(".food-slider");
let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener("mousedown", (e) => {
  isDown = true;
  slider.classList.add("active");
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});
slider.addEventListener("mouseleave", () => {
  isDown = false;
  slider.classList.remove("active");
});
slider.addEventListener("mouseup", () => {
  isDown = false;
  slider.classList.remove("active");
});
slider.addEventListener("mousemove", (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 2; // geser lebih cepat
  slider.scrollLeft = scrollLeft - walk;
});
