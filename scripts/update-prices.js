#!/usr/bin/env node
// Обновляет цены и наличие в products.js по данным essens.kg.
//
// Правила:
//  • Обычные товары: цена = цена essens.kg. Если на essens.kg акция —
//    price = акционная цена, oldPrice = обычная (на сайте показывается зачёркнутой).
//  • Духи с ценой партнёра (поле tier): обычная цена фиксирована
//    (классика 2500, премиум 3000, люкс 4000). Если на essens.kg на этот
//    аромат акция −X%, к цене партнёра применяется та же скидка −X%.
//  • Наличие (inStock) берётся со страницы товара.
//
// Запуск: node scripts/update-prices.js        (нужен Node.js 18+)
// Без зависимостей. Ничего не записывает, если essens.kg недоступен.

const fs = require("fs");
const path = require("path");

const FILE = path.join(__dirname, "..", "products.js");
const SITE = "https://www.essens.kg";
const TIER_PRICE = { classic: 2500, premium: 3000, lux: 4000 };
const UA = "Mozilla/5.0 (compatible; price-sync)";
const CONCURRENCY = 4;

const norm = (s) =>
  String(s)
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ").trim().toLowerCase().replace(/ё/g, "е");
const num = (s) => Number(String(s).replace(/[^\d,]/g, "").replace(/,\d+$/, "")) || null;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url, tries = 3) {
  for (let i = 1; i <= tries; i++) {
    try {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), 20000);
      const r = await fetch(url, { headers: { "User-Agent": UA }, signal: ctl.signal });
      clearTimeout(t);
      if (r.ok) return await r.text();
      if (r.status === 404) return null;
    } catch (e) {
      if (i === tries) throw e;
    }
    await sleep(1000 * i);
  }
  return null;
}

// Цены со страницы товара: обычная, акционная (если есть), наличие
function parsePage(html) {
  const one = html.replace(/\s+/g, " ");
  const regular = num((one.match(/<div class="price[^"]*">\s*([\d\s ]+,\d\d)\s*с/) || [])[1]);
  const discM = one.match(/<div class="discounted-price(?![^"]*d-none)[^"]*">\s*([\d\s ]+,\d\d)\s*с/);
  const discounted = discM ? num(discM[1]) : null;
  const ld = one.match(/"offers":\{"@type":"Offer","priceCurrency":"KGS","price":([\d.]+)[^}]*?"availability":"([^"]*)"/);
  const ldPrice = ld ? Math.round(Number(ld[1])) : null;
  const inStock = ld ? /InStock/.test(ld[2]) : true;
  const reg = regular || ldPrice;
  if (!reg) return null;
  // акция: отдельная акционная цена, либо JSON-LD цена ниже обычной
  let sale = discounted && discounted < reg ? discounted : null;
  if (!sale && ldPrice && ldPrice < reg) sale = ldPrice;
  return { regular: reg, sale, inStock };
}

async function findUrl(name) {
  const tryQuery = async (q) => {
    const html = await get(`${SITE}/layout/search_modal_handler.php?searched=${encodeURIComponent(q)}`);
    if (!html) return null;
    const want = norm(name);
    for (const m of html.matchAll(/href='([^']+)'[\s\S]*?<div class='good-name'>([^<]*)<\/div>/g)) {
      if (norm(m[2]) === want) return m[1];
    }
    return null;
  };
  const clean = name.replace(/\s+/g, " ").trim();
  return (await tryQuery(clean)) || (await tryQuery(clean.split(" – ").pop())) || (await tryQuery(clean.split(" ").pop()));
}

function applyPrices(p, info) {
  const before = JSON.stringify([p.price, p.oldPrice, p.inStock]);
  const pct = info.sale ? info.sale / info.regular : 1;
  if (p.tier && TIER_PRICE[p.tier]) {
    const base = TIER_PRICE[p.tier];
    if (info.sale) {
      p.price = Math.round((base * pct) / 10) * 10; // до 10 сом
      p.oldPrice = base;
    } else {
      p.price = base;
      delete p.oldPrice;
    }
  } else if (info.sale) {
    p.price = info.sale;
    p.oldPrice = info.regular;
  } else {
    p.price = info.regular;
    delete p.oldPrice;
  }
  if (info.inStock) delete p.inStock;
  else p.inStock = false;
  return before !== JSON.stringify([p.price, p.oldPrice, p.inStock]);
}

async function main() {
  const src = fs.readFileSync(FILE, "utf8");
  const m = src.match(/const PRODUCTS = (\[[\s\S]*?\n\]);/);
  if (!m) throw new Error("PRODUCTS array not found in products.js");
  const products = JSON.parse(m[1]);

  const log = { changed: [], sales: [], failed: [], urlsFound: 0 };
  let ok = 0;
  let i = 0;
  async function worker() {
    while (i < products.length) {
      const p = products[i++];
      try {
        if (!p.url) {
          p.url = await findUrl(p.name);
          if (p.url) log.urlsFound++;
        }
        if (!p.url) throw new Error("not found on essens.kg");
        const html = await get(p.url);
        const info = html && parsePage(html);
        if (!info) throw new Error("no price on page");
        ok++;
        const old = p.price;
        if (applyPrices(p, info)) log.changed.push(`${p.name}: ${old} → ${p.price}${p.oldPrice ? ` (было ${p.oldPrice})` : ""}${p.inStock === false ? " [нет в наличии]" : ""}`);
        if (p.oldPrice) log.sales.push(`${p.name}: ${p.oldPrice} → ${p.price}`);
      } catch (e) {
        log.failed.push(`${p.name}: ${e.message}`);
      }
      await sleep(150);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  const summary = [
    `Проверено: ${ok}/${products.length}, ссылок найдено: ${log.urlsFound}`,
    `Изменено: ${log.changed.length}`, ...log.changed.map((s) => "  • " + s),
    `Сейчас в акции: ${log.sales.length}`, ...log.sales.map((s) => "  • " + s),
    `Ошибки: ${log.failed.length}`, ...log.failed.map((s) => "  • " + s),
  ].join("\n");
  console.log(summary);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, "```\n" + summary + "\n```\n");

  // Защита: если essens.kg почти не ответил — ничего не меняем
  if (ok < products.length * 0.5) {
    console.error("Слишком много ошибок — products.js не изменён.");
    process.exit(1);
  }

  // Ничего не изменилось — файл не трогаем (чтобы не было пустых коммитов)
  if (JSON.stringify(products) === JSON.stringify(JSON.parse(m[1]))) {
    console.log("products.js не изменён.");
    return;
  }

  const date = new Date().toLocaleDateString("ru-RU", { timeZone: "Asia/Bishkek" });
  const header =
    `// Товары с essens.kg (цены проверены ${date}, scripts/update-prices.js).\n` +
    `// Цены на духи — цены партнёра: классика 2500, премиум 3000, люкс 4000 сом (поле tier).\n` +
    `// Во время акции essens.kg: price — цена со скидкой, oldPrice — обычная цена.`;
  const out = header + "\nconst PRODUCTS = " + JSON.stringify(products, null, 2) + ";" + src.slice(m.index + m[0].length);
  fs.writeFileSync(FILE, out);
}

if (require.main === module) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
module.exports = { parsePage, applyPrices };
