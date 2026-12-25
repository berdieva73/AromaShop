// Номер WhatsApp для заказов (в международном формате, без +)
const WHATSAPP = "996705405494"; // 0705 405 494
// Скидка для зарегистрированных покупателей
const MEMBER_DISCOUNT = 0.2;
const memberPrice = (price) => Math.round(price * (1 - MEMBER_DISCOUNT));

const products = window.PRODUCTS || [];
const I18N = window.I18N;
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Язык: сохранённый → язык браузера → русский
const saved = localStorage.getItem("lang");
const browser = (navigator.language || "ru").slice(0, 2);
let lang = I18N[saved] ? saved : I18N[browser] ? browser : "ru";
const t = (k) => I18N[lang][k] ?? I18N.ru[k];
const fmt = (n) => n.toLocaleString("ru-RU") + " " + t("currency");

function pname(p) {
  if (lang === "ru") return p.name;
  for (const { re, t: tr } of window.NAME_PATTERNS) {
    if (re.test(p.name)) return p.name.replace(re, tr[lang]);
  }
  return p.name;
}
function pcat(p) {
  const k = { "для женщин": "women", "для мужчин": "men", "для детей": "kids" }[p.cat.toLowerCase()];
  return k ? t("groups")[k] : p.cat;
}

// Группы категорий (ключи переводятся через I18N.groups)
function group(p) {
  const c = p.cat.toLowerCase();
  if (c.includes("женщин")) return "women";
  if (c.includes("мужчин")) return "men";
  if (c.includes("luxury")) return "lux";
  if (c.includes("детей")) return "kids";
  if (c.includes("must have")) return "cosmetics";
  if (c.includes("aloe") || c.includes("hand") || c.includes("colostrum")) return "body";
  if (c.includes("vitassens") || c.includes("canassens")) return "health";
  return "other";
}
products.forEach((p) => (p.group = group(p)));

const groups = ["all", ...new Set(products.map((p) => p.group))];
let state = { group: "all", q: "", sort: "pop" };
let cart = JSON.parse(localStorage.getItem("cart") || "{}");

// Переключатель языка
$("#lang").innerHTML = window.LANGS.map((l) => `<option value="${l.code}">${l.label}</option>`).join("");
$("#lang").addEventListener("change", (e) => setLang(e.target.value));

function setLang(code) {
  lang = code;
  localStorage.setItem("lang", code);
  document.documentElement.lang = code;
  document.title = t("title");
  $("#lang").value = code;
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  renderChips();
  render();
  renderCart();
}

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
    .map((g) => `<button class="chip ${g === state.group ? "active" : ""}" data-g="${g}">${esc(t("groups")[g])}</button>`)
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

function render() {
  let list = products.filter(
    (p) =>
      (state.group === "all" || p.group === state.group) &&
      (!state.q || (p.name + " " + pname(p) + " " + p.cat).toLowerCase().includes(state.q))
  );
  const sorters = {
    pop: (a, b) => b.reviews - a.reviews,
    asc: (a, b) => a.price - b.price,
    desc: (a, b) => b.price - a.price,
    name: (a, b) => pname(a).localeCompare(pname(b), lang),
  };
  list.sort(sorters[state.sort]);
  $("#found").textContent = t("found").replace("{n}", list.length);
  $("#grid").innerHTML = list.length
    ? list
        .map((p) => {
          const n = esc(pname(p));
          return `
      <article class="card">
        <div class="pic"><img src="${p.img}" alt="${n}" loading="lazy"></div>
        <div class="stars">★★★★★<small>(${p.reviews})</small></div>
        <div class="cat">${esc(pcat(p))}</div>
        <div class="name" title="${n}">${n}</div>
        <a class="member" href="#join">${esc(t("member"))}: <b>${fmt(memberPrice(p.price))}</b></a>
        <div class="card-foot">
          <span class="price">${fmt(p.price)}</span>
          ${p.inStock === false
            ? `<button class="add" disabled>${esc(t("out_of_stock"))}</button>`
            : `<button class="add" data-id="${p.id}">${esc(t("add"))}</button>`}
        </div>
      </article>`;
        })
        .join("")
    : `<p class="empty">${esc(t("empty"))}</p>`;
}
$("#grid").addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (!id) return;
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  toast();
});

// Корзина
const cartItems = () =>
  Object.entries(cart)
    .map(([id, q]) => ({ p: products.find((x) => x.id == id), q }))
    .filter((x) => x.p && x.p.inStock !== false); // товары «нет в наличии» в заказ не попадают

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}
function renderCart() {
  const items = cartItems();
  $("#cartCount").textContent = items.reduce((s, x) => s + x.q, 0);
  $("#cartTotal").textContent = fmt(items.reduce((s, x) => s + x.q * x.p.price, 0));
  $("#cartItems").innerHTML = items.length
    ? items
        .map(
          ({ p, q }) => `
      <div class="line">
        <img src="${p.img}" alt="">
        <div><div class="n">${esc(pname(p))}</div><div class="p">${fmt(p.price)} × ${q}</div></div>
        <div class="qty">
          <button data-d="-1" data-id="${p.id}">−</button><b>${q}</b><button data-d="1" data-id="${p.id}">+</button>
        </div>
      </div>`
        )
        .join("")
    : `<p class="empty">${esc(t("cart_empty"))}</p>`;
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
  const items = cartItems();
  if (!items.length) return;
  const total = items.reduce((s, x) => s + x.q * x.p.price, 0);
  // В заказе указываем и оригинальное название, чтобы продавец точно понял товар
  const text =
    t("wa_hello") + "\n" +
    items
      .map(({ p, q }) => {
        const n = pname(p) === p.name ? p.name : `${pname(p)} (${p.name})`;
        return `• ${n} × ${q} = ${fmt(p.price * q)}`;
      })
      .join("\n") +
    `\n${t("total")}: ${fmt(total)}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
};

// ---------- Оплата картой: Stripe Checkout (тестовый режим) ----------
// Работает только там, где есть серверная функция Netlify. На GitHub Pages её нет,
// поэтому кнопка показывается, только если функция отвечает.
const PAY_API = "/.netlify/functions/create-checkout";

fetch(PAY_API, { method: "GET" })
  .then((r) => { if (r.status === 405) $("#payBox").hidden = false; })
  .catch(() => {});

$("#payCard").onclick = async () => {
  const items = cartItems().map(({ p, q }) => ({ id: p.id, qty: q }));
  if (!items.length) return toast(t("cart_empty"));
  const btn = $("#payCard");
  btn.disabled = true;
  try {
    const r = await fetch(PAY_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items, lang }),
    });
    const data = await r.json();
    if (!r.ok || !data.url) throw new Error(data.error || "error");
    location.href = data.url; // страница оплаты Stripe
  } catch (e) {
    console.error("Payment error:", e);
    toast(t("pay_error"));
    btn.disabled = false;
  }
};

// Вернулись со Stripe кнопкой «Назад» — страница из кэша, кнопку снова включаем
window.addEventListener("pageshow", () => { $("#payCard").disabled = false; });

// Возврат со Stripe: ?paid=1 — успех, ?paid=0 — отмена
(function paymentResult() {
  const paid = new URLSearchParams(location.search).get("paid");
  if (paid === null) return;
  history.replaceState(null, "", location.pathname);
  if (paid === "1") {
    cart = {};
    saveCart();
  }
  const box = document.createElement("div");
  box.className = "notice " + (paid === "1" ? "ok" : "warn");
  box.innerHTML = `<span>${esc(t(paid === "1" ? "paid_ok" : "paid_cancel"))}</span><button aria-label="×">×</button>`;
  box.querySelector("button").onclick = () => box.remove();
  document.body.appendChild(box);
})();

$("#copyDist").onclick = async () => {
  const num = $("#distNum").textContent.trim();
  try {
    await navigator.clipboard.writeText(num);
  } catch {
    const r = document.createRange();
    r.selectNodeContents($("#distNum"));
    getSelection().removeAllRanges();
    getSelection().addRange(r);
    document.execCommand("copy");
  }
  toast(t("copied"));
};

let tId;
function toast(msg) {
  $("#toast").textContent = msg || t("toast");
  $("#toast").classList.add("show");
  clearTimeout(tId);
  tId = setTimeout(() => $("#toast").classList.remove("show"), msg ? 2600 : 1400);
}

setLang(lang);
