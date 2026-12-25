// Netlify Function: создаёт сессию Stripe Checkout (только тестовый режим / sandbox).
// Цены берутся из products.js на сервере — цене из браузера мы не доверяем.
// Нужна переменная окружения в Netlify: STRIPE_SECRET_KEY = sk_test_...

const PRODUCTS = require("../../products.js");

const STRIPE_LOCALES = { ru: "ru", en: "en" }; // для ky/uz/kk Stripe сам выберет язык браузера
const MAX_LINES = 50;
const MAX_QTY = 20;

const json = (statusCode, body) => ({
  statusCode,
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(body),
});

// Stripe API принимает form-urlencoded с вложенными ключами: line_items[0][quantity]=1
function toForm(obj, prefix, out = new URLSearchParams()) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}[${k}]` : k;
    if (v === undefined || v === null) continue;
    if (typeof v === "object") toForm(v, key, out);
    else out.append(key, String(v));
  }
  return out;
}

function buildLineItems(items) {
  if (!Array.isArray(items) || items.length === 0) throw new Error("empty");
  if (items.length > MAX_LINES) throw new Error("too_many");
  return items.map(({ id, qty }) => {
    const p = PRODUCTS.find((x) => x.id === Number(id));
    const q = Number(qty);
    if (!p) throw new Error("unknown_product");
    if (p.inStock === false) throw new Error("out_of_stock");
    if (!Number.isInteger(q) || q < 1 || q > MAX_QTY) throw new Error("bad_qty");
    return {
      quantity: q,
      price_data: {
        currency: "kgs",
        unit_amount: p.price * 100, // сом → тыйын
        product_data: { name: p.name, images: [p.img] },
      },
    };
  });
}

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return json(405, { error: "method_not_allowed" });

  const key = process.env.STRIPE_SECRET_KEY || "";
  if (!key.startsWith("sk_test_")) {
    // Защита: этот сайт работает только с тестовым (sandbox) ключом
    return json(500, { error: "stripe_test_key_missing" });
  }

  let body;
  try {
    body = JSON.parse(event.body || "{}");
  } catch {
    return json(400, { error: "bad_json" });
  }

  let line_items;
  try {
    line_items = buildLineItems(body.items);
  } catch (e) {
    return json(400, { error: e.message });
  }

  // Адрес сайта берём из настроек Netlify, а не из запроса
  const site = (process.env.URL || "").replace(/\/$/, "");
  const params = toForm({
    mode: "payment",
    success_url: `${site}/?paid=1`,
    cancel_url: `${site}/?paid=0`,
    locale: STRIPE_LOCALES[body.lang] || "auto",
    phone_number_collection: { enabled: true },
    billing_address_collection: "auto",
    line_items,
  });

  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params,
  });
  const data = await res.json();
  if (!res.ok) {
    console.error("Stripe error:", data.error && data.error.message);
    return json(502, { error: "stripe_error", message: data.error && data.error.message });
  }
  return json(200, { url: data.url });
};

// Для локальных тестов
exports._buildLineItems = buildLineItems;
exports._toForm = toForm;
