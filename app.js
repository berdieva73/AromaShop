// Номер WhatsApp для заказов (в международном формате, без +)
const WHATSAPP = "996700000000";

const products = window.PRODUCTS || [];
const $ = (s) => document.querySelector(s);
const fmt = (n) => n.toLocaleString("ru-RU") + " с";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Объединяем мелкие категории в понятные группы
function group(p) {
  const c = p.cat.toLowerCase();
  if (c.includes("женщин")) return "Для женщин";
  if (c.includes("мужчин")) return "Для мужчин";
  if (c.includes("luxury")) return "Люкс-парфюм";
  if (c.includes("детей")) return "Для детей";
  if (c.includes("must have")) return "Косметика";
  if (c.includes("aloe") || c.includes("hand") || c.includes("colostrum")) return "Уход за телом";
  if (c.includes("vitassens") || c.includes("canassens")) return "Здоровье";
  return "Другое";
}
products.forEach((p) => (p.group = group(p)));

const groups = ["Все", ...new Set(products.map((p) => p.group))];
let state = { group: "Все", q: "", sort: "pop" };
let cart = JSON.parse(localStorage.getItem("cart") || "{}");

// Hero
$("#heroPics").innerHTML = [...products]
  .filter((p) => !/perfume-[mw]\.png/.test(p.img))
  .sort((a, b) => b.reviews - a.reviews)
  .slice(0, 6)
  .map((p) => `<img src="${p.img}" alt="${esc(p.name)}" loading="lazy">`)
  .join("");

// Фильтры
function renderChips() {
  $("#chips").innerHTML = groups
    .map((g) => `<button class="chip ${g === state.group ? "active" : ""}" data-g="${esc(g)}">${esc(g)}</button>`)
    .join("");
}
$("#chips").addEventListener("click", (e) => {
  const g = e.target.dataset.g;
  if (!g) return;
  state.group = g;
  renderChips();
  render();
});
$("#search").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); render(); });
$("#sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });

function stars(n) {
  return `<div class="stars">★★★★★<small>(${n})</small></div>`;
}

function render() {
  let list = products.filter(
    (p) =>
      (state.group === "Все" || p.group === state.group) &&
      (!state.q || (p.name + " " + p.cat).toLowerCase().includes(state.q))
  );
  const sorters = {
    pop: (a, b) => b.reviews - a.reviews,
    asc: (a, b) => a.price - b.price,
    desc: (a, b) => b.price - a.price,
    name: (a, b) => a.name.localeCompare(b.name, "ru"),
  };
  list.sort(sorters[state.sort]);
  $("#found").textContent = `Найдено товаров: ${list.length}`;
  $("#grid").innerHTML = list.length
    ? list
        .map(
          (p) => `
      <article class="card">
        <div class="pic"><img src="${p.img}" alt="${esc(p.name)}" loading="lazy"></div>
        ${stars(p.reviews)}
        <div class="cat">${esc(p.cat)}</div>
        <div class="name" title="${esc(p.name)}">${esc(p.name)}</div>
        <div class="card-foot">
          <span class="price">${fmt(p.price)}</span>
          <button class="add" data-id="${p.id}">В корзину</button>
        </div>
      </article>`
        )
        .join("")
    : `<p class="empty">Ничего не найдено</p>`;
}
$("#grid").addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (!id) return;
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  toast();
});

// Корзина
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}
function renderCart() {
  const items = Object.entries(cart)
    .map(([id, q]) => ({ p: products.find((x) => x.id == id), q }))
    .filter((x) => x.p);
  $("#cartCount").textContent = items.reduce((s, x) => s + x.q, 0);
  $("#cartTotal").textContent = fmt(items.reduce((s, x) => s + x.q * x.p.price, 0));
  $("#cartItems").innerHTML = items.length
    ? items
        .map(
          ({ p, q }) => `
      <div class="line">
        <img src="${p.img}" alt="">
        <div><div class="n">${esc(p.name)}</div><div class="p">${fmt(p.price)} × ${q}</div></div>
        <div class="qty">
          <button data-d="-1" data-id="${p.id}">−</button><b>${q}</b><button data-d="1" data-id="${p.id}">+</button>
        </div>
      </div>`
        )
        .join("")
    : `<p class="empty">Корзина пуста</p>`;
}
$("#cartItems").addEventListener("click", (e) => {
  const { id, d } = e.target.dataset;
  if (!id) return;
  cart[id] = (cart[id] || 0) + Number(d);
  if (cart[id] <= 0) delete cart[id];
  saveCart();
});

const openCart = (v) => {
  $("#drawer").classList.toggle("show", v);
  $("#overlay").classList.toggle("show", v);
};
$("#openCart").onclick = () => openCart(true);
$("#closeCart").onclick = () => openCart(false);
$("#overlay").onclick = () => openCart(false);

$("#checkout").onclick = () => {
  const items = Object.entries(cart)
    .map(([id, q]) => ({ p: products.find((x) => x.id == id), q }))
    .filter((x) => x.p);
  if (!items.length) return;
  const total = items.reduce((s, x) => s + x.q * x.p.price, 0);
  const text =
    "Здравствуйте! Хочу заказать:\n" +
    items.map(({ p, q }) => `• ${p.name} × ${q} = ${fmt(p.price * q)}`).join("\n") +
    `\nИтого: ${fmt(total)}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
};

let tId;
function toast() {
  $("#toast").classList.add("show");
  clearTimeout(tId);
  tId = setTimeout(() => $("#toast").classList.remove("show"), 1400);
}

renderChips();
render();
renderCart();
