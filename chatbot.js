// Чат-бот Максаткан ESSENS: отвечает на частые вопросы и ищет товары.
// Работает прямо в браузере, без сервера. Использует products, t, fmt, pname,
// memberPrice, cart, saveCart, toast, lang и WHATSAPP из app.js.

const DIST_NUMBER = "950159356";
const INSTAGRAM = "essens_bussines";

const BOT = {
  ru: {
    title: "Помощник Максаткан ESSENS",
    status: "Отвечает сразу",
    ph: "Напишите вопрос или код аромата",
    quick: { discount: "Скидка 20%", register: "Регистрация", order: "Как заказать", delivery: "Доставка", find: "Найти товар", contact: "Связаться" },
    greet: "Здравствуйте! Я помощник Максаткан ESSENS. Подскажу цены, расскажу про скидку 20% и как оформить заказ. Выберите вопрос ниже или напишите код аромата, например w187.",
    hello: "Здравствуйте! Чем могу помочь?",
    discount: "После регистрации в ESSENS все товары дешевле на 20%. Например, парфюм за {p} будет стоить {m}. Цена со скидкой указана в каждой карточке товара.",
    register: "Для регистрации укажите номер дистрибьютора <b>{d}</b>. Если нужна помощь с регистрацией, напишите в Instagram @{i}.",
    order: "Нажмите «В корзину» у нужных товаров, откройте корзину (значок справа вверху) и нажмите «Оформить заказ в WhatsApp». Список товаров и сумма отправятся консультанту автоматически.",
    delivery: "Условия и сроки доставки зависят от города. Уточните их у консультанта в WhatsApp или Instagram:",
    find: "Напишите код аромата (например, w187 или m041) или название товара, и я покажу цену.",
    found: "Вот что нашлось:",
    more: "Ещё {n} — смотрите в каталоге.",
    notfound: "Не нашёл такой товар. Попробуйте код аромата, например w187, или спросите консультанта:",
    fallback: "Я отвечаю на простые вопросы: скидка, регистрация, заказ, доставка, поиск товара. С остальным поможет консультант:",
    contact: "Связаться с консультантом:",
  },
  en: {
    title: "Maksatkan ESSENS assistant",
    status: "Replies instantly",
    ph: "Type a question or perfume code",
    quick: { discount: "20% discount", register: "Registration", order: "How to order", delivery: "Delivery", find: "Find a product", contact: "Contact" },
    greet: "Hi! I'm the Maksatkan ESSENS assistant. I can tell you prices, explain the 20% discount and how to order. Pick a question below or type a perfume code, e.g. w187.",
    hello: "Hello! How can I help?",
    discount: "After registering with ESSENS, every product is 20% cheaper. For example, a perfume priced {p} will cost {m}. The member price is shown on every product card.",
    register: "To register, enter distributor number <b>{d}</b>. If you need help signing up, message @{i} on Instagram.",
    order: "Tap “Add to cart” on the products you want, open the cart (icon at the top right) and tap “Order via WhatsApp”. The product list and total are sent to the consultant automatically.",
    delivery: "Delivery terms and times depend on your city. Please check with the consultant on WhatsApp or Instagram:",
    find: "Type a perfume code (e.g. w187 or m041) or a product name and I'll show you the price.",
    found: "Here's what I found:",
    more: "{n} more in the catalogue.",
    notfound: "I couldn't find that product. Try a perfume code like w187, or ask the consultant:",
    fallback: "I can answer simple questions: discount, registration, ordering, delivery, finding a product. For anything else, ask the consultant:",
    contact: "Contact the consultant:",
  },
  ky: {
    title: "Максаткан ESSENS жардамчысы",
    status: "Дароо жооп берет",
    ph: "Суроо же жыттын кодун жазыңыз",
    quick: { discount: "20% арзандатуу", register: "Катталуу", order: "Кантип заказ берем", delivery: "Жеткирүү", find: "Товар табуу", contact: "Байланышуу" },
    greet: "Саламатсызбы! Мен Максаткан ESSENS жардамчысымын. Бааларды айтып, 20% арзандатуу жана заказ берүү тууралуу түшүндүрөм. Төмөндөн суроо тандаңыз же жыттын кодун жазыңыз, мисалы w187.",
    hello: "Саламатсызбы! Эмне жардам керек?",
    discount: "ESSENS'ке катталгандан кийин бардык товарлар 20% арзан болот. Мисалы, {p} турган парфюм {m} болот. Арзандатылган баа ар бир товардын карточкасында көрсөтүлгөн.",
    register: "Катталуу үчүн дистрибьютордун номерин көрсөтүңүз: <b>{d}</b>. Катталууда жардам керек болсо, Instagram'дагы @{i} барагына жазыңыз.",
    order: "Керектүү товарлардагы «Себетке» баскычын басыңыз, себетти ачыңыз (жогорку оң бурчтагы белги) жана «WhatsApp аркылуу заказ берүү» баскычын басыңыз. Товарлардын тизмеси жана суммасы консультантка өзү жөнөтүлөт.",
    delivery: "Жеткирүүнүн шарттары жана мөөнөтү шаарга жараша болот. Консультанттан WhatsApp же Instagram аркылуу сураңыз:",
    find: "Жыттын кодун (мисалы, w187 же m041) же товардын атын жазыңыз, мен баасын көрсөтөм.",
    found: "Мына табылгандар:",
    more: "Дагы {n} товар каталогдо.",
    notfound: "Мындай товар табылган жок. Жыттын кодун жазып көрүңүз, мисалы w187, же консультанттан сураңыз:",
    fallback: "Мен жөнөкөй суроолорго жооп берем: арзандатуу, катталуу, заказ, жеткирүү, товар издөө. Калганы боюнча консультант жардам берет:",
    contact: "Консультант менен байланышуу:",
  },
  uz: {
    title: "Maksatkan ESSENS yordamchisi",
    status: "Darhol javob beradi",
    ph: "Savol yoki atir kodini yozing",
    quick: { discount: "20% chegirma", register: "Ro‘yxatdan o‘tish", order: "Qanday buyurtma beraman", delivery: "Yetkazib berish", find: "Mahsulot topish", contact: "Bog‘lanish" },
    greet: "Assalomu alaykum! Men Maksatkan ESSENS yordamchisiman. Narxlarni aytaman, 20% chegirma va buyurtma berish haqida tushuntiraman. Quyidan savol tanlang yoki atir kodini yozing, masalan w187.",
    hello: "Assalomu alaykum! Qanday yordam bera olaman?",
    discount: "ESSENS’da ro‘yxatdan o‘tgach, barcha mahsulotlar 20% arzon bo‘ladi. Masalan, {p} turadigan atir {m} bo‘ladi. Chegirmali narx har bir mahsulot kartochkasida ko‘rsatilgan.",
    register: "Ro‘yxatdan o‘tish uchun distribyutor raqamini kiriting: <b>{d}</b>. Yordam kerak bo‘lsa, Instagram’dagi @{i} sahifasiga yozing.",
    order: "Kerakli mahsulotlarda «Savatga» tugmasini bosing, savatni oching (yuqori o‘ng burchakdagi belgi) va «WhatsApp orqali buyurtma berish» tugmasini bosing. Mahsulotlar ro‘yxati va summasi maslahatchiga avtomatik yuboriladi.",
    delivery: "Yetkazib berish shartlari va muddati shaharga bog‘liq. Maslahatchidan WhatsApp yoki Instagram orqali so‘rang:",
    find: "Atir kodini (masalan, w187 yoki m041) yoki mahsulot nomini yozing, men narxini ko‘rsataman.",
    found: "Mana nima topildi:",
    more: "Yana {n} ta katalogda.",
    notfound: "Bunday mahsulot topilmadi. Atir kodini yozib ko‘ring, masalan w187, yoki maslahatchidan so‘rang:",
    fallback: "Men oddiy savollarga javob beraman: chegirma, ro‘yxatdan o‘tish, buyurtma, yetkazib berish, mahsulot qidirish. Qolganlari bo‘yicha maslahatchi yordam beradi:",
    contact: "Maslahatchi bilan bog‘lanish:",
  },
  kk: {
    title: "Максаткан ESSENS көмекшісі",
    status: "Бірден жауап береді",
    ph: "Сұрақ немесе иіс кодын жазыңыз",
    quick: { discount: "20% жеңілдік", register: "Тіркелу", order: "Қалай тапсырыс беремін", delivery: "Жеткізу", find: "Тауар табу", contact: "Байланысу" },
    greet: "Сәлеметсіз бе! Мен Максаткан ESSENS көмекшісімін. Бағаларды айтып, 20% жеңілдік пен тапсырыс беру туралы түсіндіремін. Төменнен сұрақ таңдаңыз немесе иіс кодын жазыңыз, мысалы w187.",
    hello: "Сәлеметсіз бе! Немен көмектесе аламын?",
    discount: "ESSENS-ке тіркелгеннен кейін барлық тауарлар 20% арзандайды. Мысалы, {p} тұратын парфюм {m} болады. Жеңілдік бағасы әр тауардың карточкасында көрсетілген.",
    register: "Тіркелу үшін дистрибьютор нөмірін көрсетіңіз: <b>{d}</b>. Тіркелуге көмек керек болса, Instagram-дағы @{i} парақшасына жазыңыз.",
    order: "Керекті тауарлардағы «Себетке» батырмасын басыңыз, себетті ашыңыз (жоғарғы оң жақтағы белгі) және «WhatsApp арқылы тапсырыс беру» батырмасын басыңыз. Тауарлар тізімі мен сомасы кеңесшіге автоматты түрде жіберіледі.",
    delivery: "Жеткізу шарттары мен мерзімі қалаға байланысты. Кеңесшіден WhatsApp немесе Instagram арқылы сұраңыз:",
    find: "Иіс кодын (мысалы, w187 немесе m041) немесе тауар атауын жазыңыз, мен бағасын көрсетемін.",
    found: "Міне, табылғандар:",
    more: "Тағы {n} тауар каталогта.",
    notfound: "Мұндай тауар табылмады. Иіс кодын жазып көріңіз, мысалы w187, немесе кеңесшіден сұраңыз:",
    fallback: "Мен қарапайым сұрақтарға жауап беремін: жеңілдік, тіркелу, тапсырыс, жеткізу, тауар іздеу. Қалғаны бойынша кеңесші көмектеседі:",
    contact: "Кеңесшімен байланысу:",
  },
};

// Ключевые слова для распознавания вопроса (на всех 5 языках)
const INTENTS = [
  ["register", ["регистр", "катта", "register", "sign up", "signup", "ro‘yxat", "ro'yxat", "royxat", "тіркел", "дистриб", "distrib", "номер", "нөмір", "raqam"]],
  ["discount", ["скидк", "20", "40", "арзан", "discount", "sale", "chegirma", "жеңілдік", "акци"]],
  ["delivery", ["доставк", "жеткир", "жеткіз", "delivery", "shipping", "yetkaz"]],
  ["order", ["заказ", "купить", "order", "buy", "buyurtma", "тапсырыс", "сатып", "корзин", "себет", "savat", "cart"]],
  ["contact", ["instagram", "инстаграм", "whatsapp", "ватсап", "связ", "контакт", "contact", "байланыш", "байланыс", "aloqa", "bog‘lan", "bog'lan", "телефон"]],
  ["hello", ["привет", "здравств", "салам", "salam", "hello", "hi", "assalom", "сәлем", "добрый"]],
];

const bt = (k) => (BOT[lang] || BOT.ru)[k];
const fill = (s) =>
  s.replace("{p}", fmt(2500)).replace("{m}", fmt(memberPrice(2500))).replace("{d}", DIST_NUMBER).replace("{i}", INSTAGRAM);

// ---------- Разметка ----------
const root = document.createElement("div");
root.className = "bot";
root.innerHTML = `
  <button class="bot-fab" id="botFab">
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>
  </button>
  <section class="bot-panel" id="botPanel">
    <header class="bot-head">
      <div class="bot-ava">A</div>
      <div><b id="botTitle"></b><small id="botStatus"></small></div>
      <button class="bot-x" id="botClose">×</button>
    </header>
    <div class="bot-msgs" id="botMsgs"></div>
    <div class="bot-quick" id="botQuick"></div>
    <form class="bot-form" id="botForm">
      <input id="botInput" autocomplete="off">
      <button type="submit" aria-label="→">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 20.5 21 12 3 3.5 3 10l12 2-12 2z"/></svg>
      </button>
    </form>
  </section>`;
document.body.appendChild(root);

const msgs = $("#botMsgs");
let greeted = false;

function botLabels() {
  $("#botTitle").textContent = bt("title");
  $("#botStatus").textContent = bt("status");
  $("#botInput").placeholder = bt("ph");
  $("#botFab").setAttribute("aria-label", bt("title"));
  $("#botClose").setAttribute("aria-label", t("close"));
  $("#botQuick").innerHTML = Object.entries(bt("quick"))
    .map(([k, v]) => `<button data-q="${k}">${esc(v)}</button>`)
    .join("");
}

function addMsg(html, who = "bot") {
  const el = document.createElement("div");
  el.className = "msg " + who;
  el.innerHTML = html;
  msgs.appendChild(el);
  msgs.scrollTop = msgs.scrollHeight;
  return el;
}

function botSay(html) {
  const typing = addMsg("<span class='dots'><i></i><i></i><i></i></span>");
  setTimeout(() => {
    typing.innerHTML = html;
    msgs.scrollTop = msgs.scrollHeight;
  }, 450);
}

const contacts = () => `
  <div class="msg-links">
    <a href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener">WhatsApp</a>
    <a href="https://www.instagram.com/${INSTAGRAM}/" target="_blank" rel="noopener">Instagram</a>
  </div>`;

function productCards(list) {
  const shown = list.slice(0, 4);
  return (
    esc(bt("found")) +
    shown
      .map(
        (p) => `
    <div class="mini">
      <img src="${p.img}" alt="">
      <div>
        <div class="mini-n">${esc(pname(p))}</div>
        <div class="mini-p">${fmt(p.price)} · <span>${esc(t("member"))}: ${fmt(memberPrice(p.price))}</span></div>
        ${p.inStock === false ? `<span class="mini-oos">${esc(t("out_of_stock"))}</span>` : `<button class="mini-add" data-add="${p.id}">${esc(t("add"))}</button>`}
      </div>
    </div>`
      )
      .join("") +
    (list.length > shown.length ? `<div class="mini-more">${esc(bt("more").replace("{n}", list.length - shown.length))}</div>` : "")
  );
}

function searchProducts(q) {
  const codes = q.match(/\b[wm]\s?\d{3}\b/g);
  if (codes) {
    const cs = codes.map((c) => c.replace(/\s/, ""));
    return products.filter((p) => cs.some((c) => new RegExp(`\\b${c}\\b`, "i").test(p.name)));
  }
  const words = q.split(/[^\p{L}\d]+/u).filter((w) => w.length >= 3 && !["для", "the", "and", "uchun"].includes(w));
  if (!words.length) return null;
  // латинская K в названии «Kрем для рук» на essens.kg → приводим к кириллице
  const hay = (p) => (p.name + " " + pname(p) + " " + p.cat).toLowerCase().replace(/k(?=[а-я])/g, "к");
  return products
    .map((p) => ({ p, s: words.filter((w) => hay(p).includes(w)).length }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || b.p.reviews - a.p.reviews)
    .map((x) => x.p);
}

function answer(intent) {
  switch (intent) {
    case "discount": return fill(bt("discount"));
    case "register":
      return fill(bt("register")) +
        `<div class="msg-links"><button data-copy>${esc(t("copy"))} ${DIST_NUMBER}</button>
         <a href="https://www.instagram.com/${INSTAGRAM}/" target="_blank" rel="noopener">Instagram</a></div>`;
    case "order": return esc(bt("order"));
    case "delivery": return esc(bt("delivery")) + contacts();
    case "find": return esc(bt("find"));
    case "contact": return esc(bt("contact")) + contacts();
    case "hello": return esc(bt("hello"));
  }
}

function reply(text) {
  const q = text.toLowerCase().trim();
  if (!q) return;
  // 1) код аромата — сразу ищем товар
  if (/\b[wm]\s?\d{3}\b/.test(q)) {
    const r = searchProducts(q);
    return botSay(r.length ? productCards(r) : esc(bt("notfound")) + contacts());
  }
  // 2) частые вопросы
  for (const [intent, keys] of INTENTS) {
    // короткие слова (hi) — только целым словом, чтобы не срабатывать внутри "which"
    const hit = (k) => (k.length <= 2 && /[a-z]/.test(k) ? new RegExp(`\\b${k}\\b`).test(q) : q.includes(k));
    if (keys.some(hit)) return botSay(answer(intent));
  }
  // 3) поиск по названию
  const r = searchProducts(q);
  if (r && r.length) return botSay(productCards(r));
  botSay(esc(bt("fallback")) + contacts());
}

// ---------- События ----------
function openBot(v) {
  root.classList.toggle("open", v);
  if (v && !greeted) {
    greeted = true;
    addMsg(esc(bt("greet")));
  }
  if (v) setTimeout(() => $("#botInput").focus(), 200);
}
$("#botFab").onclick = () => openBot(!root.classList.contains("open"));
$("#botClose").onclick = () => openBot(false);

$("#botForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const v = $("#botInput").value;
  if (!v.trim()) return;
  addMsg(esc(v), "me");
  $("#botInput").value = "";
  reply(v);
});

$("#botQuick").addEventListener("click", (e) => {
  const k = e.target.dataset.q;
  if (!k) return;
  addMsg(esc(bt("quick")[k]), "me");
  botSay(answer(k));
});

msgs.addEventListener("click", async (e) => {
  const add = e.target.dataset.add;
  if (add) {
    cart[add] = (cart[add] || 0) + 1;
    saveCart();
    toast();
  }
  if (e.target.hasAttribute("data-copy")) {
    try { await navigator.clipboard.writeText(DIST_NUMBER); } catch {}
    toast(t("copied"));
  }
});

// Смена языка: обновляем надписи; если разговора ещё не было — приветствие на новом языке
$("#lang").addEventListener("change", () => {
  botLabels();
  if (msgs.children.length <= 1) {
    msgs.innerHTML = "";
    greeted = false;
    if (root.classList.contains("open")) openBot(true);
  }
});

botLabels();
