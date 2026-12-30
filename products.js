// Товары с essens.kg (цены проверены 30.12.2026, scripts/update-prices.js).
// Цены на духи — цены партнёра: классика 2500, премиум 3000, люкс 4000 сом (поле tier).
// Во время акции essens.kg: price — цена со скидкой, oldPrice — обычная цена.
const PRODUCTS = [
  {
    "id": 1,
    "name": "Туалетная вода для девочек – Яркая Звезда",
    "cat": "Для детей",
    "price": 1620,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/g10150_Kids-perfume_star_GIRL.png",
    "reviews": 49,
    "url": "https://www.essens.kg/tualetnaya-voda-dlya-devochek-yarkaya-zvezda-d316441/"
  },
  {
    "id": 2,
    "name": "Aloe vera Набор",
    "cat": "Aloe vera",
    "price": 3365,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/setch54.jpg",
    "reviews": 6,
    "url": "https://www.essens.kg/aloe-vera-nabor-d355161/"
  },
  {
    "id": 3,
    "name": "Дуэт средств с алоэ",
    "cat": "Aloe vera",
    "price": 1690,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/setch79%20Aloe%20Care%20Duo.jpg",
    "reviews": 10,
    "url": "https://www.essens.kg/duet-sredstv-s-aloe-d498363/"
  },
  {
    "id": 4,
    "name": "Туалетная вода для мальчиков – Мистическая луна",
    "cat": "Для детей",
    "price": 1620,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/b00150_Kids-perfume_moon_BOY.png",
    "reviews": 38,
    "url": "https://www.essens.kg/tualetnaya-voda-dlya-malychikov-misticheskaya-d316442/"
  },
  {
    "id": 5,
    "name": "Аромат для дома – Величественный король",
    "cat": "Home Perfume",
    "price": 2695,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/hps11_02.jpg",
    "reviews": 22,
    "url": "https://www.essens.kg/aromat-dlya-doma-velichestvenniy-koroly-d416242/"
  },
  {
    "id": 6,
    "name": "Мягкий Спрей с Алоэ Вера - набор",
    "cat": "Aloe vera",
    "price": 4730,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/AVE61_65_66_soft_spray_NEW_all.jpg",
    "reviews": 30,
    "url": "https://www.essens.kg/myagkiy-sprey-s-aloe-vera-nabor-d341439/"
  },
  {
    "id": 7,
    "name": "Набор для здоровья Vitassens",
    "cat": "Vitassens",
    "price": 3525,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/setch67.jpg",
    "reviews": 12,
    "url": "https://www.essens.kg/nabor-dlya-zdorovyya-vitassens-d402008/"
  },
  {
    "id": 8,
    "name": "Тимьяновый крем",
    "cat": "Vitassens",
    "price": 1785,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/vit_thyme01.jpg",
    "reviews": 84,
    "url": "https://www.essens.kg/timyyanoviy-krem-d354893/"
  },
  {
    "id": 9,
    "name": "Удлиняющая тушь для ресниц - Royal Blue",
    "cat": "MUST HAVE EDITION",
    "price": 1800,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/extrav04_blue01.jpg",
    "reviews": 37,
    "url": "https://www.essens.kg/udlinyayushtaya-tushy-dlya-resnits-royal-blue-d363843/"
  },
  {
    "id": 10,
    "name": "Жидкая подводка для глаз — черная",
    "cat": "MUST HAVE EDITION",
    "price": 1000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/leliner01_01.jpg",
    "reviews": 74,
    "url": "https://www.essens.kg/zhidkaya-podvodka-dlya-glaz-chernaya-d521509/"
  },
  {
    "id": 11,
    "name": "Антиоксидантная тканевая маска",
    "cat": "MUST HAVE EDITION",
    "price": 360,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/mhe15_01.jpg",
    "reviews": 101,
    "url": "https://www.essens.kg/antioksidantnaya-tkanevaya-maska-d461365/"
  },
  {
    "id": 12,
    "name": "Набор Clean Girl",
    "cat": "MUST HAVE EDITION",
    "price": 4545,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/setch88_Clean_Girl_Combo_mockup.jpg",
    "reviews": 3,
    "url": "https://www.essens.kg/nabor-clean-girl-d533211/"
  },
  {
    "id": 13,
    "name": "Canassens согревающий гель",
    "cat": "Canassens",
    "price": 1785,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/Canassens_warming01.jpg",
    "reviews": 111,
    "url": "https://www.essens.kg/canassens-sogrevayushtiy-gely-d341378/"
  },
  {
    "id": 14,
    "name": "Canassens охлаждающий гель",
    "cat": "Canassens",
    "price": 1785,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/Canassens_cooling01.jpg",
    "reviews": 66,
    "inStock": false,
    "url": "https://www.essens.kg/canassens-ohlazhdayushtiy-gely-d341379/"
  },
  {
    "id": 15,
    "name": "Набор кремов для рук и ног",
    "cat": "Hand & Foot Care",
    "price": 1860,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/setch21.jpg",
    "reviews": 40,
    "inStock": false,
    "url": "https://www.essens.kg/nabor-kremov-dlya-ruk-i-nog-d290265/"
  },
  {
    "id": 16,
    "name": "Мужской парфюм m906",
    "cat": "Для мужчин",
    "price": 3000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/M906_01.jpg",
    "reviews": 75,
    "tier": "premium",
    "url": "https://www.essens.kg/muzhskoy-parfyum-m906-d404945/"
  },
  {
    "id": 17,
    "name": "Женский парфюм w908",
    "cat": "Для женщин",
    "price": 3000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/W_908_01.jpg",
    "reviews": 41,
    "tier": "premium",
    "url": "https://www.essens.kg/zhenskiy-parfyum-w908-d477803/"
  },
  {
    "id": 18,
    "name": "Женский парфюм w909",
    "cat": "Для женщин",
    "price": 3000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/W_909_01.jpg",
    "reviews": 70,
    "tier": "premium",
    "url": "https://www.essens.kg/zhenskiy-parfyum-w909-d477804/"
  },
  {
    "id": 19,
    "name": "Женский парфюм w911",
    "cat": "Для женщин",
    "price": 3000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/W_911_01.jpg",
    "reviews": 73,
    "tier": "premium",
    "url": "https://www.essens.kg/zhenskiy-parfyum-w911-d477806/"
  },
  {
    "id": 20,
    "name": "Набор «Веселье и увлажнение»",
    "cat": "НОВОГОДНЕЕ ПРЕДЛОЖЕНИЕ",
    "price": 780,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/setch81.jpg",
    "reviews": 7,
    "url": "https://www.essens.kg/nabor-veselye-i-uvlazhnenie-d498491/"
  },
  {
    "id": 21,
    "name": "Набор Canassens ",
    "cat": "Canassens",
    "price": 3570,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/setherb1_01.jpg",
    "reviews": 86,
    "inStock": false,
    "url": "https://www.essens.kg/nabor-canassens-nbsp-d373857/"
  },
  {
    "id": 22,
    "name": "Парфюм для женщин w196",
    "cat": "Для женщин",
    "price": 3000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/W196_01.jpg",
    "reviews": 139,
    "tier": "premium",
    "url": "https://www.essens.kg/parfyum-dlya-zhenshtin-w196-d402018/"
  },
  {
    "id": 23,
    "name": "Парфюм для женщин w192",
    "cat": "Для женщин",
    "price": 3000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/W192_01.jpg",
    "reviews": 127,
    "url": "https://www.essens.kg/parfyum-dlya-zhenshtin-w192-d326849/",
    "tier": "premium"
  },
  {
    "id": 24,
    "name": "Парфюм для женщин w187",
    "cat": "Для женщин",
    "price": 3000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/W187_01.jpg",
    "reviews": 227,
    "tier": "premium",
    "url": "https://www.essens.kg/parfyum-dlya-zhenshtin-w187-d326844/"
  },
  {
    "id": 25,
    "name": "Парфюм для женщин w186",
    "cat": "Для женщин",
    "price": 3000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/W186_01.jpg",
    "reviews": 104,
    "url": "https://www.essens.kg/parfyum-dlya-zhenshtin-w186-d326843/",
    "tier": "premium"
  },
  {
    "id": 26,
    "name": "Парфюм для женщин w185",
    "cat": "Для женщин",
    "price": 3000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/W185_01.jpg",
    "reviews": 83,
    "url": "https://www.essens.kg/parfyum-dlya-zhenshtin-w185-d326842/",
    "tier": "premium"
  },
  {
    "id": 27,
    "name": "Парфюм для женщин w179",
    "cat": "Для женщин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
    "reviews": 102,
    "url": "https://www.essens.kg/parfyum-dlya-zhenshtin-w179-d238216/",
    "tier": "classic"
  },
  {
    "id": 28,
    "name": "Парфюм для женщин w177",
    "cat": "Для женщин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
    "reviews": 136,
    "tier": "classic",
    "url": "https://www.essens.kg/parfyum-dlya-zhenshtin-w177-d238214/"
  },
  {
    "id": 29,
    "name": "Духи женщин w149",
    "cat": "Для женщин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
    "reviews": 88,
    "url": "https://www.essens.kg/duhi-zhenshtin-w149-d127774/",
    "tier": "classic"
  },
  {
    "id": 30,
    "name": "Парфюм для женщин w138",
    "cat": "Для женщин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
    "reviews": 71,
    "tier": "classic",
    "url": "https://www.essens.kg/parfyum-dlya-zhenshtin-w138-d19753/"
  },
  {
    "id": 31,
    "name": "Духи женщин w134",
    "cat": "Для женщин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
    "reviews": 75,
    "tier": "classic",
    "url": "https://www.essens.kg/duhi-zhenshtin-w134-d19749/"
  },
  {
    "id": 32,
    "name": "Духи женщин w132",
    "cat": "Для женщин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
    "reviews": 4,
    "url": "https://www.essens.kg/duhi-zhenshtin-w132-d19747/",
    "tier": "classic"
  },
  {
    "id": 33,
    "name": "Парфюм для женщин w130",
    "cat": "Для женщин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
    "reviews": 113,
    "tier": "classic",
    "url": "https://www.essens.kg/parfyum-dlya-zhenshtin-w130-d1196/"
  },
  {
    "id": 34,
    "name": "Парфюм для женщин w115",
    "cat": "Для женщин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
    "reviews": 151,
    "tier": "classic",
    "url": "https://www.essens.kg/parfyum-dlya-zhenshtin-w115-d171/"
  },
  {
    "id": 35,
    "name": "Духи для женщин w110",
    "cat": "Для женщин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
    "reviews": 69,
    "url": "https://www.essens.kg/duhi-dlya-zhenshtin-w110-d166/",
    "tier": "classic"
  },
  {
    "id": 36,
    "name": "Парфюм для женщин w105",
    "cat": "Для женщин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
    "reviews": 200,
    "tier": "classic",
    "url": "https://www.essens.kg/parfyum-dlya-zhenshtin-w105-d161/"
  },
  {
    "id": 37,
    "name": "Мужской парфюм m049",
    "cat": "Для мужчин",
    "price": 3000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/M049_01.jpg",
    "reviews": 35,
    "tier": "premium",
    "url": "https://www.essens.kg/muzhskoy-parfyum-m049-d402058/"
  },
  {
    "id": 38,
    "name": "Мужской парфюм m045",
    "cat": "Для мужчин",
    "price": 3000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/M045_01.jpg",
    "reviews": 173,
    "tier": "premium",
    "url": "https://www.essens.kg/muzhskoy-parfyum-m045-d326834/"
  },
  {
    "id": 39,
    "name": "Мужской парфюм m044",
    "cat": "Для мужчин",
    "price": 3000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/M044_01.jpg",
    "reviews": 38,
    "url": "https://www.essens.kg/muzhskoy-parfyum-m044-d326833/",
    "tier": "premium"
  },
  {
    "id": 40,
    "name": "Мужской парфюм m043",
    "cat": "Для мужчин",
    "price": 3000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/M043_01.jpg",
    "reviews": 105,
    "url": "https://www.essens.kg/muzhskoy-parfyum-m043-d326832/",
    "tier": "premium"
  },
  {
    "id": 41,
    "name": "Мужской парфюм m042",
    "cat": "Для мужчин",
    "price": 3000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/M042_01.jpg",
    "reviews": 108,
    "tier": "premium",
    "url": "https://www.essens.kg/muzhskoy-parfyum-m042-d326831/"
  },
  {
    "id": 42,
    "name": "Мужской парфюм m041",
    "cat": "Для мужчин",
    "price": 3000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/M041_01.jpg",
    "reviews": 180,
    "tier": "premium",
    "url": "https://www.essens.kg/muzhskoy-parfyum-m041-d326830/"
  },
  {
    "id": 43,
    "name": "Мужской парфюм m039",
    "cat": "Для мужчин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-m.png",
    "reviews": 9,
    "url": "https://www.essens.kg/muzhskoy-parfyum-m039-d238205/",
    "tier": "classic"
  },
  {
    "id": 44,
    "name": "Мужской парфюм m038",
    "cat": "Для мужчин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-m.png",
    "reviews": 109,
    "url": "https://www.essens.kg/muzhskoy-parfyum-m038-d238204/",
    "tier": "classic"
  },
  {
    "id": 45,
    "name": "Мужской парфюм m037",
    "cat": "Для мужчин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-m.png",
    "reviews": 4,
    "url": "https://www.essens.kg/muzhskoy-parfyum-m037-d238203/",
    "tier": "classic"
  },
  {
    "id": 46,
    "name": "Мужской парфюм m036",
    "cat": "Для мужчин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/m036_02.jpg",
    "reviews": 56,
    "tier": "classic",
    "url": "https://www.essens.kg/muzhskoy-parfyum-m036-d238202/"
  },
  {
    "id": 47,
    "name": "Мужской парфюм m035",
    "cat": "Для мужчин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/m035_02.jpg",
    "reviews": 12,
    "url": "https://www.essens.kg/muzhskoy-parfyum-m035-d238201/",
    "tier": "classic"
  },
  {
    "id": 48,
    "name": "Мужской парфюм m022",
    "cat": "Для мужчин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/m022_02.jpg",
    "reviews": 130,
    "tier": "classic",
    "url": "https://www.essens.kg/muzhskoy-parfyum-m022-d98441/"
  },
  {
    "id": 49,
    "name": "Мужской парфюм m013",
    "cat": "Для мужчин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/m013_02.jpg",
    "reviews": 59,
    "tier": "classic",
    "url": "https://www.essens.kg/muzhskoy-parfyum-m013-d1322/"
  },
  {
    "id": 50,
    "name": "Мужской парфюм m001",
    "cat": "Для мужчин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/m001_02.jpg",
    "reviews": 177,
    "tier": "classic",
    "url": "https://www.essens.kg/muzhskoy-parfyum-m001-d177/"
  },
  {
    "id": 51,
    "name": "Крем для ног",
    "cat": "Hand & Foot Care",
    "price": 960,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/fc01.jpg",
    "reviews": 220,
    "url": "https://www.essens.kg/krem-dlya-nog-d129876/"
  },
  {
    "id": 52,
    "name": "Kрем для рук",
    "cat": "Hand & Foot Care",
    "price": 900,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/hc01.png",
    "reviews": 117,
    "inStock": false,
    "url": "https://www.essens.kg/krem-dlya-ruk-d129545/"
  },
  {
    "id": 53,
    "name": "Лимитированный крем для рук - Рождество",
    "cat": "Hand & Foot Care",
    "price": 420,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/hc03.jpg",
    "reviews": 23,
    "url": "https://www.essens.kg/limitirovanniy-krem-dlya-ruk-rozhdestvo-d210794/"
  },
  {
    "id": 54,
    "name": "Набор кремов для рук",
    "cat": "Hand & Foot Care",
    "price": 1560,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/hc91.png",
    "reviews": 68,
    "url": "https://www.essens.kg/nabor-kremov-dlya-ruk-d129558/"
  },
  {
    "id": 55,
    "name": "Женский парфюмированный набор w107",
    "cat": "Для женщин",
    "price": 3530,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/setw107t_01.jpg",
    "reviews": 11,
    "url": "https://www.essens.kg/zhenskiy-parfyumirovanniy-nabor-w107-d411006/"
  },
  {
    "id": 56,
    "name": "Женский парфюмированный набор w141",
    "cat": "Для женщин",
    "price": 3530,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/setw141t_01.jpg",
    "reviews": 11,
    "url": "https://www.essens.kg/zhenskiy-parfyumirovanniy-nabor-w141-d411009/"
  },
  {
    "id": 57,
    "name": "Женский парфюмированный набор w171",
    "cat": "Для женщин",
    "price": 3530,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/setw171t_01.jpg",
    "reviews": 3,
    "url": "https://www.essens.kg/zhenskiy-parfyumirovanniy-nabor-w171-d411014/"
  },
  {
    "id": 58,
    "name": "Женский парфюмированный набор w184",
    "cat": "Для женщин",
    "price": 3800,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/W184_set01.jpg",
    "reviews": 8,
    "url": "https://www.essens.kg/zhenskiy-parfyumirovanniy-nabor-w184-d363340/"
  },
  {
    "id": 59,
    "name": "Женский парфюмированный набор w187",
    "cat": "Для женщин",
    "price": 3800,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/W187_set01.jpg",
    "reviews": 4,
    "url": "https://www.essens.kg/zhenskiy-parfyumirovanniy-nabor-w187-d363343/"
  },
  {
    "id": 60,
    "name": "Женский парфюмированный набор w188",
    "cat": "Для женщин",
    "price": 3800,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/W188_set01.jpg",
    "reviews": 15,
    "url": "https://www.essens.kg/zhenskiy-parfyumirovanniy-nabor-w188-d363344/"
  },
  {
    "id": 61,
    "name": "Мужской парфюмированный набор m007",
    "cat": "Для мужчин",
    "price": 3530,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/setm007t_01.jpg",
    "reviews": 4,
    "url": "https://www.essens.kg/muzhskoy-parfyumirovanniy-nabor-m007-d411003/"
  },
  {
    "id": 62,
    "name": "Мужской парфюмированный набор m008",
    "cat": "Для мужчин",
    "price": 3530,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/setm008t_01.jpg",
    "reviews": 2,
    "url": "https://www.essens.kg/muzhskoy-parfyumirovanniy-nabor-m008-d410999/"
  },
  {
    "id": 63,
    "name": "Мужской парфюмированный набор m025",
    "cat": "Для мужчин",
    "price": 3530,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/setm025t_01.jpg",
    "reviews": 1,
    "url": "https://www.essens.kg/muzhskoy-parfyumirovanniy-nabor-m025-d411001/"
  },
  {
    "id": 64,
    "name": "Мужской парфюмированный набор m042",
    "cat": "Для мужчин",
    "price": 3800,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/M042_set01.jpg",
    "reviews": 3,
    "url": "https://www.essens.kg/muzhskoy-parfyumirovanniy-nabor-m042-d363335/"
  },
  {
    "id": 65,
    "name": "Мужской парфюмированный набор m045",
    "cat": "Для мужчин",
    "price": 3800,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/M045_set01.jpg",
    "reviews": 9,
    "url": "https://www.essens.kg/muzhskoy-parfyumirovanniy-nabor-m045-d363338/"
  },
  {
    "id": 66,
    "name": "Палитра пудровых румян 3 в 1",
    "cat": "MUST HAVE EDITION",
    "price": 1905,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/03_02.jpg",
    "reviews": 41,
    "url": "https://www.essens.kg/palitra-pudrovih-rumyan-3-v-1-d201940/"
  },
  {
    "id": 67,
    "name": "ПРОЗРАЧНАЯ ПУДРА \"Сэконд скин\"",
    "cat": "MUST HAVE EDITION",
    "price": 1635,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/sspow02_Transparent_Powder.jpg",
    "reviews": 56,
    "url": "https://www.essens.kg/prozrachnaya-pudra-sekond-skin-d201915/"
  },
  {
    "id": 68,
    "name": "Максимальное восстановление с маской",
    "cat": "MUST HAVE EDITION",
    "price": 2550,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/setch80-Ultimate-Mask-Retreat_gif_RGB.jpg",
    "reviews": 2,
    "url": "https://www.essens.kg/maksimalynoe-vosstanovlenie-s-maskoy-d498364/"
  },
  {
    "id": 69,
    "name": "Контурный карандаш для лица 03 Deep",
    "cat": "MUST HAVE EDITION",
    "price": 1200,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/cons03_01.jpg",
    "reviews": 5,
    "url": "https://www.essens.kg/konturniy-karandash-dlya-litsa-03-deep-d363850/"
  },
  {
    "id": 70,
    "name": "Хайлайтер 3в1",
    "cat": "MUST HAVE EDITION",
    "price": 1600,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/blush03_01.jpg",
    "reviews": 38,
    "url": "https://www.essens.kg/haylayter-3v1-d363358/"
  },
  {
    "id": 71,
    "name": "Жидкая помада нюд 01",
    "cat": "MUST HAVE EDITION",
    "price": 1560,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/nll01_01.jpg",
    "reviews": 5,
    "url": "https://www.essens.kg/zhidkaya-pomada-nyud-01-d363817/"
  },
  {
    "id": 72,
    "name": "Жидкая помада нюд 02",
    "cat": "MUST HAVE EDITION",
    "price": 1560,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/nll02_01.jpg",
    "reviews": 12,
    "url": "https://www.essens.kg/zhidkaya-pomada-nyud-02-d363818/"
  },
  {
    "id": 73,
    "name": "Жидкая помада нюд 04",
    "cat": "MUST HAVE EDITION",
    "price": 1560,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/nll04_01.jpg",
    "reviews": 5,
    "url": "https://www.essens.kg/zhidkaya-pomada-nyud-04-d363820/"
  },
  {
    "id": 74,
    "name": "Жидкая помада нюд 05",
    "cat": "MUST HAVE EDITION",
    "price": 1560,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/nll05_01.jpg",
    "reviews": 5,
    "url": "https://www.essens.kg/zhidkaya-pomada-nyud-05-d363821/"
  },
  {
    "id": 75,
    "name": "Жидкая помада нюд 07",
    "cat": "MUST HAVE EDITION",
    "price": 1560,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/nll07_01.jpg",
    "reviews": 8,
    "url": "https://www.essens.kg/zhidkaya-pomada-nyud-07-d363823/"
  },
  {
    "id": 76,
    "name": "Люксовый парфюм – Божественный зелёный",
    "cat": "Luxury Perfume Collection",
    "price": 4000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/lux01_Divine_Green_01.jpg",
    "reviews": 110,
    "url": "https://www.essens.kg/lyuksoviy-parfyum-bozhestvenniy-zelioniy-d411820/",
    "tier": "lux"
  },
  {
    "id": 77,
    "name": "Люксовый парфюм – Серебряный апельсин",
    "cat": "Luxury Perfume Collection",
    "price": 4000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/lux02_Silver_Orange_01.jpg",
    "reviews": 149,
    "url": "https://www.essens.kg/lyuksoviy-parfyum-serebryaniy-apelysin-d411821/",
    "tier": "lux"
  },
  {
    "id": 78,
    "name": "Люксовый парфюм – Голубой ультрамарин",
    "cat": "Luxury Perfume Collection",
    "price": 4000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/lux03_Ultramarine_Blue_01.jpg",
    "reviews": 174,
    "url": "https://www.essens.kg/lyuksoviy-parfyum-goluboy-ulytramarin-d411822/",
    "tier": "lux"
  },
  {
    "id": 79,
    "name": "Люксовый парфюм – Алая аура",
    "cat": "Luxury Perfume Collection",
    "price": 4000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/lux04_Crimson%20Aura_01.jpg",
    "reviews": 116,
    "inStock": false,
    "tier": "lux",
    "url": "https://www.essens.kg/lyuksoviy-parfyum-alaya-aura-d411823/"
  },
  {
    "id": 80,
    "name": "Люксовый парфюм – Звёздное сияние",
    "cat": "Luxury Perfume Collection",
    "price": 4000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/lux05_Stellar%20Glow_01.jpg",
    "reviews": 45,
    "url": "https://www.essens.kg/lyuksoviy-parfyum-zviozdnoe-siyanie-d411824/",
    "tier": "lux"
  },
  {
    "id": 81,
    "name": "Люксовый парфюм – Рубиновый шёпот",
    "cat": "Luxury Perfume Collection",
    "price": 4000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/lux06_Ruby%20Whisper_01.jpg",
    "reviews": 110,
    "inStock": false,
    "tier": "lux",
    "url": "https://www.essens.kg/lyuksoviy-parfyum-rubinoviy-shiopot-d411825/"
  },
  {
    "id": 82,
    "name": "Люксовый парфюм – Вечное пламя",
    "cat": "Luxury Perfume Collection",
    "price": 4000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/lux07_Eternal_Ember_01.jpg",
    "reviews": 55,
    "url": "https://www.essens.kg/lyuksoviy-parfyum-vechnoe-plamya-d411826/",
    "tier": "lux"
  },
  {
    "id": 83,
    "name": "Люксовый парфюм – Чёрное солнце",
    "cat": "Luxury Perfume Collection",
    "price": 4000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/lux08_Solar_Noire_01.jpg",
    "reviews": 67,
    "url": "https://www.essens.kg/lyuksoviy-parfyum-chiornoe-solntse-d411827/",
    "tier": "lux"
  },
  {
    "id": 84,
    "name": "Люксовый парфюм – Сияние ночи",
    "cat": "Luxury Perfume Collection",
    "price": 4000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/lux09_Nocturne%20Reserve_01.jpg",
    "reviews": 93,
    "url": "https://www.essens.kg/lyuksoviy-parfyum-siyanie-nochi-d411828/",
    "tier": "lux"
  },
  {
    "id": 85,
    "name": "Люксовый парфюм – Дух Запада",
    "cat": "Luxury Perfume Collection",
    "price": 4000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/lux10_Western%20Spirit_01.jpg",
    "reviews": 46,
    "url": "https://www.essens.kg/lyuksoviy-parfyum-duh-zapada-d411829/",
    "tier": "lux"
  },
  {
    "id": 86,
    "name": "Питательный крем Colostrum",
    "cat": "Colostrum",
    "price": 1120,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/col16n_01.jpg",
    "reviews": 284,
    "url": "https://www.essens.kg/pitatelyniy-krem-colostrum-d172538/"
  },
  {
    "id": 87,
    "name": "Парфюм для женщин w102",
    "cat": "Для женщин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
    "reviews": 367,
    "url": "https://www.essens.kg/parfyum-dlya-zhenshtin-w102-d158/",
    "tier": "classic"
  },
  {
    "id": 88,
    "name": "Гель для умывания с силиконовой щеточкой",
    "cat": "MUST HAVE EDITION",
    "price": 1320,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/mhe02---facial-cleanser_01.jpg",
    "reviews": 315,
    "url": "https://www.essens.kg/gely-dlya-umivaniya-s-silikonovoy-shtetochkoy-d297259/"
  },
  {
    "id": 89,
    "name": "Парфюм для женщин w111",
    "cat": "Для женщин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
    "reviews": 371,
    "url": "https://www.essens.kg/parfyum-dlya-zhenshtin-w111-d167/",
    "tier": "classic"
  },
  {
    "id": 90,
    "name": "Парфюм для женщин w153",
    "cat": "Для женщин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
    "reviews": 331,
    "url": "https://www.essens.kg/parfyum-dlya-zhenshtin-w153-d127866/",
    "tier": "classic"
  },
  {
    "id": 91,
    "name": "Твердый дезодорант Део Стик с Алоэ Верa",
    "cat": "Aloe vera",
    "price": 1030,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/ave83n_01.jpg",
    "reviews": 459,
    "url": "https://www.essens.kg/tverdiy-dezodorant-deo-stik-s-aloe-vera-d373820/"
  },
  {
    "id": 92,
    "name": "Увлажняющий крем для лица",
    "cat": "Aloe vera",
    "price": 1650,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/ave104_AVE_hydrating_face_cream_01.jpg",
    "reviews": 573,
    "url": "https://www.essens.kg/uvlazhnyayushtiy-krem-dlya-litsa-d299073/",
    "inStock": false
  },
  {
    "id": 93,
    "name": "Сыворотка для лица с бакучиолом",
    "cat": "MUST HAVE EDITION",
    "price": 1850,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/mhe09_MHE_Bakuchiol-Oil-Serum_2022_01.jpg",
    "reviews": 337,
    "url": "https://www.essens.kg/sivorotka-dlya-litsa-s-bakuchiolom-d300932/"
  },
  {
    "id": 94,
    "name": "Мужской парфюм m028",
    "cat": "Для мужчин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-m.png",
    "reviews": 247,
    "url": "https://www.essens.kg/muzhskoy-parfyum-m028-d129098/",
    "tier": "classic"
  },
  {
    "id": 95,
    "name": "Парфюм для женщин w182",
    "cat": "Для женщин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/w18250_perfume-w.jpg",
    "reviews": 221,
    "url": "https://www.essens.kg/parfyum-dlya-zhenshtin-w182-d238219/",
    "tier": "classic"
  },
  {
    "id": 96,
    "name": "Мужской парфюм m003",
    "cat": "Для мужчин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/m003_02.jpg",
    "reviews": 495,
    "url": "https://www.essens.kg/muzhskoy-parfyum-m003-d179/",
    "tier": "classic"
  },
  {
    "id": 97,
    "name": "Подарочный бумажный пакет - Рождество 2026",
    "cat": "Рекламная продукция",
    "price": 150,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/156_01.jpg",
    "reviews": 13,
    "url": "https://www.essens.kg/podarochniy-bumazhniy-paket-rozhdestvo-2026-d532376/"
  },
  {
    "id": 98,
    "name": "Рождественский гель для душа m024",
    "cat": "Для мужчин",
    "price": 775,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/Xmas2026_KAZ_Shower_Gel_e-shop.jpg",
    "reviews": 0,
    "url": "https://www.essens.kg/rozhdestvenskiy-gely-dlya-dusha-m024-d533152/"
  },
  {
    "id": 99,
    "name": "БАД «Баночка с Импульсом Женственности»",
    "cat": "MUST HAVE EDITION",
    "price": 4260,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/mhe22r_01_.jpg",
    "reviews": 0,
    "url": "https://www.essens.kg/bad-banochka-s-impulysom-zhenstvennosti-d531319/"
  },
  {
    "id": 100,
    "name": "Рождественский гель для душа w111",
    "cat": "Для женщин",
    "price": 775,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/Xmas2026_KAZ_Shower_Gel_e-shop.jpg",
    "reviews": 0,
    "url": "https://www.essens.kg/rozhdestvenskiy-gely-dlya-dusha-w111-d533148/"
  },
  {
    "id": 101,
    "name": "Рождественский гель для душа w117",
    "cat": "Для женщин",
    "price": 775,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/Xmas2026_KAZ_Shower_Gel_e-shop.jpg",
    "reviews": 0,
    "url": "https://www.essens.kg/rozhdestvenskiy-gely-dlya-dusha-w117-d533150/"
  },
  {
    "id": 102,
    "name": "Рождественский гель для душа w171",
    "cat": "Для женщин",
    "price": 775,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/Xmas2026_KAZ_Shower_Gel_e-shop.jpg",
    "reviews": 0,
    "url": "https://www.essens.kg/rozhdestvenskiy-gely-dlya-dusha-w171-d533151/"
  },
  {
    "id": 103,
    "name": "Рождественский гель для душа w182",
    "cat": "Для женщин",
    "price": 775,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/Xmas2026_KAZ_Shower_Gel_e-shop.jpg",
    "reviews": 1,
    "url": "https://www.essens.kg/rozhdestvenskiy-gely-dlya-dusha-w182-d533149/"
  },
  {
    "id": 104,
    "name": "Магнессенс - БАД",
    "cat": "Vitassens",
    "price": 1345,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/vit11r_01.jpg",
    "reviews": 0,
    "url": "https://www.essens.kg/magnessens-bad-d531316/"
  },
  {
    "id": 105,
    "name": "Мужской парфюм m051",
    "cat": "Для мужчин",
    "price": 3000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/M_051_01.jpg",
    "reviews": 48,
    "tier": "premium",
    "url": "https://www.essens.kg/muzhskoy-parfyum-m051-d531558/"
  },
  {
    "id": 106,
    "name": "Мужской парфюм m052",
    "cat": "Для мужчин",
    "price": 3000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/M_052_01.jpg",
    "reviews": 21,
    "tier": "premium",
    "url": "https://www.essens.kg/muzhskoy-parfyum-m052-d531560/"
  },
  {
    "id": 107,
    "name": "Мужской парфюм m053",
    "cat": "Для мужчин",
    "price": 3000,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/M_053_01.jpg",
    "reviews": 58,
    "tier": "premium",
    "url": "https://www.essens.kg/muzhskoy-parfyum-m053-d531562/"
  },
  {
    "id": 108,
    "name": "Набор пробников — ароматы 2026",
    "cat": "Для женщин",
    "price": 400,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/sets26_01.jpg",
    "reviews": 169,
    "url": "https://www.essens.kg/nabor-probnikov-aromati-2026-d533147/"
  },
  {
    "id": 109,
    "name": "Aloe vera Мягкий спрей плюс",
    "cat": "Aloe vera",
    "price": 1715,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/AVE65_soft_spray_plus_2022_ave65_02.jpg",
    "reviews": 119,
    "url": "https://www.essens.kg/aloe-vera-myagkiy-sprey-plyus-d316367/"
  },
  {
    "id": 110,
    "name": "Духи женщин w133",
    "cat": "Для женщин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
    "reviews": 0,
    "url": "https://www.essens.kg/duhi-zhenshtin-w133-d19748/",
    "tier": "classic",
    "inStock": false
  },
  {
    "id": 111,
    "name": "Мужской парфюм m015",
    "cat": "Для мужчин",
    "price": 2500,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/m015_02.jpg",
    "reviews": 180,
    "url": "https://www.essens.kg/muzhskoy-parfyum-m015-d1324/",
    "tier": "classic"
  },
  {
    "id": 112,
    "name": "Бальзам после бритья с Алоэ вера",
    "cat": "Aloe vera",
    "price": 660,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/ave42n_01.jpg",
    "reviews": 254,
    "url": "https://www.essens.kg/balyzam-posle-brityya-s-aloe-vera-d396307/"
  },
  {
    "id": 113,
    "name": "Духи Будуар",
    "cat": "Для женщин",
    "price": 3000,
    "tier": "premium",
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/W_915_01.jpg",
    "reviews": 12,
    "url": "https://www.essens.kg/duhi-buduar-d531056/"
  },
  {
    "id": 114,
    "name": "Бумажная подарочная коробка - ESSENS Рождество 2026",
    "cat": "Рекламная продукция",
    "price": 120,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/pb07_01.jpg",
    "reviews": 24,
    "url": "https://www.essens.kg/bumazhnaya-podarochnaya-korobka-essens-rozhdestv-d411615/"
  },
  {
    "id": 115,
    "name": "Бумажная подарочная коробка - чёрный&белый",
    "cat": "Рекламная продукция",
    "price": 95,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/pb08_01.jpg",
    "reviews": 6,
    "url": "https://www.essens.kg/bumazhnaya-podarochnaya-korobka-chiorniy-beliy-d411616/"
  },
  {
    "id": 116,
    "name": "Бумажная подарочная коробка - Белый & Розовый",
    "cat": "Рекламная продукция",
    "price": 95,
    "img": "https://static.essensworld.com/images/f/webp/goods/thumb/pb10_01.jpg",
    "reviews": 8,
    "url": "https://www.essens.kg/bumazhnaya-podarochnaya-korobka-beliy-rozoviy-d532375/"
  }
];

// Общий файл: для браузера (window.PRODUCTS) и для серверной функции оплаты (require)
if (typeof window !== "undefined") window.PRODUCTS = PRODUCTS;
if (typeof module !== "undefined") module.exports = PRODUCTS;
