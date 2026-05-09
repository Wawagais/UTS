const cakes = [
  { name: "Chocolate Cake",     img: "pict/Chocolate cake.jpg",  price: 55000, tag: "Best Seller",   desc: "Kaya cokelat belgia, lembut di dalam, dengan ganache glossy yang menggoda." },
  { name: "Red Velvet Cake",    img: "pict/Red velvet.jpg", price: 50000, tag: "Favorit",        desc: "Tekstur velvet halus dengan cream cheese frosting yang creamy." },
  { name: "Cheesecake",         img: "pict/cheseecake.jpg",      price: 40000, tag: "Premium",        desc: "Creamy dan dense dengan crust graham cracker yang renyah." },
  { name: "Tiramisu",           img: "pict/Tiramisu.jpg",        price: 45000, tag: "Klasik Italia",  desc: "Ladyfinger espresso berlapis mascarpone mewah, ditaburi bubuk cokelat." },
  { name: "Matcha Cake",        img: "pict/Matcha.jpg",     price: 48000, tag: "Japanese Style", desc: "Matcha premium Jepang dengan sponge ringan dan krim manis." },
  { name: "Black Forest",       img: "pict/blackforest.jpg",    price: 52000, tag: "Timeless",       desc: "Lapisan cokelat gelap, krim whipped, dan ceri segar yang menyegarkan." },
  { name: "Strawberry Cake",    img: "pict/strawberry.jpg", price: 53000, tag: "Fruity",         desc: "Sponge vanilla berlapis selai stroberi segar dan krim ringan." },
  { name: "Lemon Drizzle Cake", img: "pict/lemon.jpg",      price: 46000, tag: "Segar",          desc: "Moist dan zesty dengan sirup lemon yang meresap sempurna." },
  { name: "Carrot Cake",        img: "pict/carrot.jpg",     price: 49000, tag: "Healthy Twist",  desc: "Wortel segar dipadu rempah hangat, dengan cream cheese frosting yang gurih." },
];

let cart = [];
let lightboxIndex = 0;

function rupiah(n) {
  return "Rp " + n.toLocaleString("id-ID");
}

function showSection(id) {
  document.querySelectorAll("section").forEach(s => s.style.display = "none");
  document.getElementById(id).style.display = "block";

  document.querySelectorAll("nav li").forEach(li => li.classList.remove("active"));
  document.getElementById("nav-" + id)?.classList.add("active");

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (id === "shop") renderShop();
  if (id === "gallery") renderGallery();
}

function renderShop() {
  const container = document.getElementById("shop-cards");
  if (container.dataset.rendered) return; 

  container.innerHTML = cakes.map((cake, i) => `
    <div class="card">
      <img src="${cake.img}" alt="${cake.name}" />
      <h3>${cake.name}</h3>
      <span class="card-price">${rupiah(cake.price)}</span>
      <button class="add-btn" onclick="addToCart(${i})">+ Tambah ke Keranjang</button>
    </div>
  `).join("");

  container.dataset.rendered = true;
}


function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  if (grid.dataset.rendered) return;

  grid.innerHTML = cakes.map((cake, i) => `
    <div class="gallery-item" onclick="openLightbox(${i})">
      <img src="${cake.img}" alt="${cake.name}" />
      <div class="gallery-overlay">
        <div class="overlay-content">
          <span class="overlay-tag">${cake.tag}</span>
          <h4>${cake.name}</h4>
          <p>${cake.desc}</p>
          <span class="overlay-price">${rupiah(cake.price)}</span>
        </div>
      </div>
    </div>
  `).join("");

  grid.dataset.rendered = true;
}

function openLightbox(index) {
  lightboxIndex = index;
  updateLightbox();
  document.getElementById("lightbox-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function updateLightbox() {
  const cake = cakes[lightboxIndex];
  document.getElementById("lightbox-img").src = cake.img;
  document.getElementById("lightbox-img").alt = cake.name;
  document.getElementById("lightbox-tag").textContent = cake.tag;
  document.getElementById("lightbox-name").textContent = cake.name;
  document.getElementById("lightbox-desc").textContent = cake.desc;
  document.getElementById("lightbox-price").textContent = rupiah(cake.price);
  document.getElementById("lightbox-add-btn").onclick = () => addToCart(lightboxIndex);
}

function changeLightbox(dir) {
  lightboxIndex = (lightboxIndex + dir + cakes.length) % cakes.length;
  updateLightbox();
}

function closeLightbox(e) {
  if (!e || e.target === document.getElementById("lightbox-overlay") || e.target.classList.contains("lightbox-close")) {
    document.getElementById("lightbox-overlay").classList.remove("open");
    document.body.style.overflow = "";
  }
}

document.addEventListener("keydown", e => {
  const overlay = document.getElementById("lightbox-overlay");
  if (!overlay.classList.contains("open")) return;
  if (e.key === "ArrowRight") changeLightbox(1);
  if (e.key === "ArrowLeft")  changeLightbox(-1);
  if (e.key === "Escape")     closeLightbox();
});

function addToCart(index) {
  const cake = cakes[index];
  const existing = cart.find(c => c.name === cake.name);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...cake, qty: 1 });
  }

  renderCartItems();
  showToast("✅ " + cake.name + " ditambahkan!");
}

function changeQty(name, delta) {
  const item = cart.find(c => c.name === name);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.name !== name);

  renderCartItems();
}

function removeFromCart(name) {
  cart = cart.filter(c => c.name !== name);
  renderCartItems();
}

function renderCartItems() {
  const count = cart.reduce((sum, c) => sum + c.qty, 0);
  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);

  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent = rupiah(total);
  document.getElementById("cart-footer").style.display = cart.length ? "block" : "none";

  const container = document.getElementById("cart-items");

  if (cart.length === 0) {
    container.innerHTML = `<div style="text-align:center;padding:40px 20px;color:#bbb;font-size:14px;">🛒<br><br>Keranjang masih kosong.</div>`;
    return;
  }

  container.innerHTML = cart.map(item => `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;border-bottom:1px solid #f5e8f0;padding-bottom:14px;">
      <img src="${item.img}" style="width:54px;height:54px;border-radius:10px;object-fit:cover;flex-shrink:0;" />
      <div style="flex:1;min-width:0;">
        <div style="font-size:13px;font-weight:600;color:#333;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.name}</div>
        <div style="font-size:12px;color:#d68ab0;font-weight:700;margin:2px 0;">${rupiah(item.price * item.qty)}</div>
        <div style="display:flex;align-items:center;gap:8px;margin-top:6px;">
          <button onclick="changeQty('${item.name}', -1)" style="width:26px;height:26px;border:1px solid #e8ccd8;border-radius:6px;cursor:pointer;background:#fff;color:#d68ab0;font-weight:700;">−</button>
          <span style="font-size:13px;font-weight:600;min-width:16px;text-align:center;">${item.qty}</span>
          <button onclick="changeQty('${item.name}', 1)"  style="width:26px;height:26px;border:1px solid #e8ccd8;border-radius:6px;cursor:pointer;background:#fff;color:#d68ab0;font-weight:700;">+</button>
        </div>
      </div>
      <button onclick="removeFromCart('${item.name}')" style="background:none;border:none;cursor:pointer;color:#ccc;font-size:16px;padding:4px;">✕</button>
    </div>
  `).join("");
}

function openCart() {
  document.getElementById("cart-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  document.getElementById("cart-overlay").classList.remove("open");
  document.body.style.overflow = "";
}

function closeCartOutside(e) {
  if (e.target === document.getElementById("cart-overlay")) closeCart();
}

function checkout() {
  if (cart.length === 0) return;
  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const pesan = "Halo Sweet Crumbs! Saya ingin memesan:\n\n"
    + cart.map(c => `• ${c.name} x${c.qty}`).join("\n")
    + `\n\nTotal: ${rupiah(total)}`;
  window.open("https://wa.me/628123456789?text=" + encodeURIComponent(pesan), "_blank");
}
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}