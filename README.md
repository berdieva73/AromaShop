# Максаткан ESSENS

Каталог парфюмерии и косметики ESSENS (товары и фото с essens.kg, обновлено 25.12.2026).
Цены на духи — цены партнёра: классика 2500, премиум 3000, люкс 4000 сом. Скидка после регистрации — 20%.
5 языков, корзина, заказ в WhatsApp, чат-бот, оплата картой через Stripe (тестовый режим).

## Автообновление цен и акций

GitHub Actions (`.github/workflows/update-prices.yml`) 2 раза в день (03:00 и 15:00 по Бишкеку)
запускает `scripts/update-prices.js`, который сверяет все товары с essens.kg:

- обычные товары — цена как на essens.kg; во время акции показывается цена со скидкой,
  старая цена зачёркнута и метка «−X%»;
- духи с ценой партнёра (классика 2500, премиум 3000, люкс 4000) — если на essens.kg на аромат
  акция −X%, к цене партнёра применяется та же скидка; после акции цена возвращается;
- наличие («Нет в наличии») — как на essens.kg.

Запустить вручную: GitHub → **Actions** → «Обновить цены с essens.kg» → **Run workflow**,
или на компьютере: `node scripts/update-prices.js`.

## Где работает

| Хостинг | Каталог, корзина, WhatsApp, бот | Оплата картой (Stripe) |
|---|---|---|
| GitHub Pages — https://berdieva73.github.io/AromaShop/ | да | нет (нет сервера) |
| Netlify | да | да |

Кнопка «Оплатить картой» появляется сама, только если на сайте есть серверная функция
`netlify/functions/create-checkout.js` (то есть на Netlify).

## Подключить оплату Stripe (sandbox)

1. В https://dashboard.stripe.com включите **тестовый режим (Test mode / Sandbox)**.
2. **Developers → API keys** → скопируйте **Secret key**, он начинается с `sk_test_`.
3. В Netlify: **Project configuration → Environment variables → Add a variable**
   - Key: `STRIPE_SECRET_KEY`
   - Value: ваш ключ `sk_test_...`
4. **Deploys → Trigger deploy → Deploy project**.

Функция принимает только тестовый ключ (`sk_test_`) — живой ключ (`sk_live_`) она отклонит.
Цены считаются на сервере из `products.js`, цене из браузера сервер не доверяет. Валюта — KGS.

Тестовая оплата: карта `4242 4242 4242 4242`, любой будущий срок, любой CVC.
Платежи видны в Stripe Dashboard → **Payments** (тестовый режим).

**Ключ `sk_test_...` никогда не кладите в код или в GitHub — только в переменные Netlify.**
