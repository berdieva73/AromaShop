// Товары и цены с essens.kg (снимок от 07.12.2026)
const PRODUCTS = [
    {
        "id":  1,
        "name":  "Туалетная вода для девочек – Яркая Звезда",
        "cat":  "Для детей",
        "price":  1620,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/g10150_Kids-perfume_star_GIRL.png",
        "reviews":  49
    },
    {
        "id":  2,
        "name":  "Aloe vera Набор",
        "cat":  "Aloe vera",
        "price":  3365,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/setch54.jpg",
        "reviews":  6
    },
    {
        "id":  3,
        "name":  "Дуэт средств с алоэ",
        "cat":  "Aloe vera",
        "price":  1690,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/setch79%20Aloe%20Care%20Duo.jpg",
        "reviews":  10
    },
    {
        "id":  4,
        "name":  "Туалетная вода для мальчиков – Мистическая луна",
        "cat":  "Для детей",
        "price":  1620,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/b00150_Kids-perfume_moon_BOY.png",
        "reviews":  38
    },
    {
        "id":  5,
        "name":  "Аромат для дома – Величественный король",
        "cat":  "Home Perfume",
        "price":  2695,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/hps11_02.jpg",
        "reviews":  22
    },
    {
        "id":  6,
        "name":  "Мягкий Спрей с Алоэ Вера - набор",
        "cat":  "Aloe vera",
        "price":  4730,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/AVE61_65_66_soft_spray_NEW_all.jpg",
        "reviews":  30
    },
    {
        "id":  7,
        "name":  "Набор для здоровья Vitassens",
        "cat":  "Vitassens",
        "price":  3525,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/setch67.jpg",
        "reviews":  12
    },
    {
        "id":  8,
        "name":  "Тимьяновый крем",
        "cat":  "Vitassens",
        "price":  1785,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/vit_thyme01.jpg",
        "reviews":  84
    },
    {
        "id":  9,
        "name":  "Удлиняющая тушь для ресниц - Royal Blue",
        "cat":  "MUST HAVE EDITION",
        "price":  1800,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/extrav04_blue01.jpg",
        "reviews":  37
    },
    {
        "id":  10,
        "name":  "Жидкая подводка для глаз — черная",
        "cat":  "MUST HAVE EDITION",
        "price":  1000,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/leliner01_01.jpg",
        "reviews":  74
    },
    {
        "id":  11,
        "name":  "Антиоксидантная тканевая маска",
        "cat":  "MUST HAVE EDITION",
        "price":  360,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/mhe15_01.jpg",
        "reviews":  101
    },
    {
        "id":  12,
        "name":  "Набор Clean Girl",
        "cat":  "MUST HAVE EDITION",
        "price":  4545,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/setch88_Clean_Girl_Combo_mockup.jpg",
        "reviews":  3
    },
    {
        "id":  13,
        "name":  "Canassens согревающий гель",
        "cat":  "Canassens",
        "price":  1785,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/Canassens_warming01.jpg",
        "reviews":  105
    },
    {
        "id":  14,
        "name":  "Canassens охлаждающий гель",
        "cat":  "Canassens",
        "price":  1785,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/Canassens_cooling01.jpg",
        "reviews":  66
    },
    {
        "id":  15,
        "name":  "Набор кремов для рук и ног",
        "cat":  "Hand \u0026 Foot Care",
        "price":  1860,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/setch21.jpg",
        "reviews":  40
    },
    {
        "id":  16,
        "name":  "Мужской парфюм m906",
        "cat":  "Для мужчин",
        "price":  2930,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/M906_01.jpg",
        "reviews":  75
    },
    {
        "id":  17,
        "name":  "Женский парфюм w908",
        "cat":  "Для женщин",
        "price":  2930,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/W_908_01.jpg",
        "reviews":  41
    },
    {
        "id":  18,
        "name":  "Женский парфюм w909",
        "cat":  "Для женщин",
        "price":  2930,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/W_909_01.jpg",
        "reviews":  70
    },
    {
        "id":  19,
        "name":  "Женский парфюм w911",
        "cat":  "Для женщин",
        "price":  2930,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/W_911_01.jpg",
        "reviews":  73
    },
    {
        "id":  20,
        "name":  "Набор «Веселье и увлажнение»",
        "cat":  "НОВОГОДНЕЕ ПРЕДЛОЖЕНИЕ",
        "price":  780,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/setch81.jpg",
        "reviews":  7
    },
    {
        "id":  21,
        "name":  "Набор Canassens ",
        "cat":  "Canassens",
        "price":  3570,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/setherb1_01.jpg",
        "reviews":  86
    },
    {
        "id":  22,
        "name":  "Парфюм для женщин w196",
        "cat":  "Для женщин",
        "price":  2930,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/W196_01.jpg",
        "reviews":  139
    },
    {
        "id":  23,
        "name":  "Парфюм для женщин w192",
        "cat":  "Для женщин",
        "price":  2930,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/W192_01.jpg",
        "reviews":  119
    },
    {
        "id":  24,
        "name":  "Парфюм для женщин w187",
        "cat":  "Для женщин",
        "price":  2930,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/W187_01.jpg",
        "reviews":  227
    },
    {
        "id":  25,
        "name":  "Парфюм для женщин w186",
        "cat":  "Для женщин",
        "price":  2930,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/W186_01.jpg",
        "reviews":  94
    },
    {
        "id":  26,
        "name":  "Парфюм для женщин w185",
        "cat":  "Для женщин",
        "price":  2930,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/W185_01.jpg",
        "reviews":  79
    },
    {
        "id":  27,
        "name":  "Парфюм для женщин w179",
        "cat":  "Для женщин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
        "reviews":  95
    },
    {
        "id":  28,
        "name":  "Парфюм для женщин w177",
        "cat":  "Для женщин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
        "reviews":  136
    },
    {
        "id":  29,
        "name":  "Духи женщин w149",
        "cat":  "Для женщин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
        "reviews":  84
    },
    {
        "id":  30,
        "name":  "Парфюм для женщин w138",
        "cat":  "Для женщин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
        "reviews":  71
    },
    {
        "id":  31,
        "name":  "Духи женщин w134",
        "cat":  "Для женщин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
        "reviews":  75
    },
    {
        "id":  32,
        "name":  "Духи женщин w132",
        "cat":  "Для женщин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
        "reviews":  4
    },
    {
        "id":  33,
        "name":  "Парфюм для женщин w130",
        "cat":  "Для женщин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
        "reviews":  113
    },
    {
        "id":  34,
        "name":  "Парфюм для женщин w115",
        "cat":  "Для женщин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
        "reviews":  151
    },
    {
        "id":  35,
        "name":  "Духи для женщин w110",
        "cat":  "Для женщин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
        "reviews":  69
    },
    {
        "id":  36,
        "name":  "Парфюм для женщин w105",
        "cat":  "Для женщин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
        "reviews":  200
    },
    {
        "id":  37,
        "name":  "Мужской парфюм m049",
        "cat":  "Для мужчин",
        "price":  2930,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/M049_01.jpg",
        "reviews":  35
    },
    {
        "id":  38,
        "name":  "Мужской парфюм m045",
        "cat":  "Для мужчин",
        "price":  2930,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/M045_01.jpg",
        "reviews":  173
    },
    {
        "id":  39,
        "name":  "Мужской парфюм m044",
        "cat":  "Для мужчин",
        "price":  2930,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/M044_01.jpg",
        "reviews":  38
    },
    {
        "id":  40,
        "name":  "Мужской парфюм m043",
        "cat":  "Для мужчин",
        "price":  2930,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/M043_01.jpg",
        "reviews":  100
    },
    {
        "id":  41,
        "name":  "Мужской парфюм m042",
        "cat":  "Для мужчин",
        "price":  2930,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/M042_01.jpg",
        "reviews":  108
    },
    {
        "id":  42,
        "name":  "Мужской парфюм m041",
        "cat":  "Для мужчин",
        "price":  2930,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/M041_01.jpg",
        "reviews":  180
    },
    {
        "id":  43,
        "name":  "Мужской парфюм m039",
        "cat":  "Для мужчин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-m.png",
        "reviews":  9
    },
    {
        "id":  44,
        "name":  "Мужской парфюм m038",
        "cat":  "Для мужчин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-m.png",
        "reviews":  109
    },
    {
        "id":  45,
        "name":  "Мужской парфюм m037",
        "cat":  "Для мужчин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-m.png",
        "reviews":  4
    },
    {
        "id":  46,
        "name":  "Мужской парфюм m036",
        "cat":  "Для мужчин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/m036_02.jpg",
        "reviews":  56
    },
    {
        "id":  47,
        "name":  "Мужской парфюм m035",
        "cat":  "Для мужчин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/m035_02.jpg",
        "reviews":  12
    },
    {
        "id":  48,
        "name":  "Мужской парфюм m022",
        "cat":  "Для мужчин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/m022_02.jpg",
        "reviews":  130
    },
    {
        "id":  49,
        "name":  "Мужской парфюм m013",
        "cat":  "Для мужчин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/m013_02.jpg",
        "reviews":  59
    },
    {
        "id":  50,
        "name":  "Мужской парфюм m001",
        "cat":  "Для мужчин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/m001_02.jpg",
        "reviews":  177
    },
    {
        "id":  51,
        "name":  "Крем для ног",
        "cat":  "Hand \u0026 Foot Care",
        "price":  960,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/fc01.jpg",
        "reviews":  220
    },
    {
        "id":  52,
        "name":  "Kрем для рук",
        "cat":  "Hand \u0026 Foot Care",
        "price":  900,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/hc01.png",
        "reviews":  117
    },
    {
        "id":  53,
        "name":  "Лимитированный крем для рук - Рождество",
        "cat":  "Hand \u0026 Foot Care",
        "price":  420,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/hc03.jpg",
        "reviews":  23
    },
    {
        "id":  54,
        "name":  "Набор кремов для рук",
        "cat":  "Hand \u0026 Foot Care",
        "price":  1560,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/hc91.png",
        "reviews":  68
    },
    {
        "id":  55,
        "name":  "Женский парфюмированный набор w107",
        "cat":  "Для женщин",
        "price":  3530,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/setw107t_01.jpg",
        "reviews":  11
    },
    {
        "id":  56,
        "name":  "Женский парфюмированный набор w141",
        "cat":  "Для женщин",
        "price":  3530,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/setw141t_01.jpg",
        "reviews":  11
    },
    {
        "id":  57,
        "name":  "Женский парфюмированный набор w171",
        "cat":  "Для женщин",
        "price":  3530,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/setw171t_01.jpg",
        "reviews":  3
    },
    {
        "id":  58,
        "name":  "Женский парфюмированный набор w184",
        "cat":  "Для женщин",
        "price":  3800,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/W184_set01.jpg",
        "reviews":  8
    },
    {
        "id":  59,
        "name":  "Женский парфюмированный набор w187",
        "cat":  "Для женщин",
        "price":  3800,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/W187_set01.jpg",
        "reviews":  4
    },
    {
        "id":  60,
        "name":  "Женский парфюмированный набор w188",
        "cat":  "Для женщин",
        "price":  3800,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/W188_set01.jpg",
        "reviews":  15
    },
    {
        "id":  61,
        "name":  "Мужской парфюмированный набор m007",
        "cat":  "Для мужчин",
        "price":  3530,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/setm007t_01.jpg",
        "reviews":  4
    },
    {
        "id":  62,
        "name":  "Мужской парфюмированный набор m008",
        "cat":  "Для мужчин",
        "price":  3530,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/setm008t_01.jpg",
        "reviews":  2
    },
    {
        "id":  63,
        "name":  "Мужской парфюмированный набор m025",
        "cat":  "Для мужчин",
        "price":  3530,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/setm025t_01.jpg",
        "reviews":  1
    },
    {
        "id":  64,
        "name":  "Мужской парфюмированный набор m042",
        "cat":  "Для мужчин",
        "price":  3800,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/M042_set01.jpg",
        "reviews":  3
    },
    {
        "id":  65,
        "name":  "Мужской парфюмированный набор m045",
        "cat":  "Для мужчин",
        "price":  3800,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/M045_set01.jpg",
        "reviews":  9
    },
    {
        "id":  66,
        "name":  "Палитра пудровых румян 3 в 1",
        "cat":  "MUST HAVE EDITION",
        "price":  1905,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/03_02.jpg",
        "reviews":  41
    },
    {
        "id":  67,
        "name":  "ПРОЗРАЧНАЯ ПУДРА \"Сэконд скин\"",
        "cat":  "MUST HAVE EDITION",
        "price":  1635,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/sspow02_Transparent_Powder.jpg",
        "reviews":  56
    },
    {
        "id":  68,
        "name":  "Максимальное восстановление с маской",
        "cat":  "MUST HAVE EDITION",
        "price":  2550,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/setch80-Ultimate-Mask-Retreat_gif_RGB.jpg",
        "reviews":  2
    },
    {
        "id":  69,
        "name":  "Контурный карандаш для лица 03 Deep",
        "cat":  "MUST HAVE EDITION",
        "price":  1200,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/cons03_01.jpg",
        "reviews":  5
    },
    {
        "id":  70,
        "name":  "Хайлайтер 3в1",
        "cat":  "MUST HAVE EDITION",
        "price":  1600,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/blush03_01.jpg",
        "reviews":  38
    },
    {
        "id":  71,
        "name":  "Жидкая помада нюд 01",
        "cat":  "MUST HAVE EDITION",
        "price":  1560,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/nll01_01.jpg",
        "reviews":  5
    },
    {
        "id":  72,
        "name":  "Жидкая помада нюд 02",
        "cat":  "MUST HAVE EDITION",
        "price":  1560,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/nll02_01.jpg",
        "reviews":  12
    },
    {
        "id":  73,
        "name":  "Жидкая помада нюд 04",
        "cat":  "MUST HAVE EDITION",
        "price":  1560,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/nll04_01.jpg",
        "reviews":  5
    },
    {
        "id":  74,
        "name":  "Жидкая помада нюд 05",
        "cat":  "MUST HAVE EDITION",
        "price":  1560,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/nll05_01.jpg",
        "reviews":  5
    },
    {
        "id":  75,
        "name":  "Жидкая помада нюд 07",
        "cat":  "MUST HAVE EDITION",
        "price":  1560,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/nll07_01.jpg",
        "reviews":  8
    },
    {
        "id":  76,
        "name":  "Люксовый парфюм – Божественный зелёный",
        "cat":  "Luxury Perfume Collection",
        "price":  3775,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/lux01_Divine_Green_01.jpg",
        "reviews":  107
    },
    {
        "id":  77,
        "name":  "Люксовый парфюм – Серебряный апельсин",
        "cat":  "Luxury Perfume Collection",
        "price":  3775,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/lux02_Silver_Orange_01.jpg",
        "reviews":  138
    },
    {
        "id":  78,
        "name":  "Люксовый парфюм – Голубой ультрамарин",
        "cat":  "Luxury Perfume Collection",
        "price":  3775,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/lux03_Ultramarine_Blue_01.jpg",
        "reviews":  168
    },
    {
        "id":  79,
        "name":  "Люксовый парфюм – Алая аура",
        "cat":  "Luxury Perfume Collection",
        "price":  3775,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/lux04_Crimson%20Aura_01.jpg",
        "reviews":  116
    },
    {
        "id":  80,
        "name":  "Люксовый парфюм – Звёздное сияние",
        "cat":  "Luxury Perfume Collection",
        "price":  3775,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/lux05_Stellar%20Glow_01.jpg",
        "reviews":  40
    },
    {
        "id":  81,
        "name":  "Люксовый парфюм – Рубиновый шёпот",
        "cat":  "Luxury Perfume Collection",
        "price":  3775,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/lux06_Ruby%20Whisper_01.jpg",
        "reviews":  110
    },
    {
        "id":  82,
        "name":  "Люксовый парфюм – Вечное пламя",
        "cat":  "Luxury Perfume Collection",
        "price":  3775,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/lux07_Eternal_Ember_01.jpg",
        "reviews":  49
    },
    {
        "id":  83,
        "name":  "Люксовый парфюм – Чёрное солнце",
        "cat":  "Luxury Perfume Collection",
        "price":  3775,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/lux08_Solar_Noire_01.jpg",
        "reviews":  64
    },
    {
        "id":  84,
        "name":  "Люксовый парфюм – Сияние ночи",
        "cat":  "Luxury Perfume Collection",
        "price":  3775,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/lux09_Nocturne%20Reserve_01.jpg",
        "reviews":  87
    },
    {
        "id":  85,
        "name":  "Люксовый парфюм – Дух Запада",
        "cat":  "Luxury Perfume Collection",
        "price":  3775,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/lux10_Western%20Spirit_01.jpg",
        "reviews":  44
    },
    {
        "id":  86,
        "name":  "Питательный крем Colostrum",
        "cat":  "Colostrum",
        "price":  1120,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/col16n_01.jpg",
        "reviews":  269
    },
    {
        "id":  87,
        "name":  "Парфюм для женщин w102",
        "cat":  "Для женщин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
        "reviews":  348
    },
    {
        "id":  88,
        "name":  "Гель для умывания с силиконовой щеточкой",
        "cat":  "MUST HAVE EDITION",
        "price":  1320,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/mhe02---facial-cleanser_01.jpg",
        "reviews":  296
    },
    {
        "id":  89,
        "name":  "Парфюм для женщин w111",
        "cat":  "Для женщин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
        "reviews":  345
    },
    {
        "id":  90,
        "name":  "Парфюм для женщин w153",
        "cat":  "Для женщин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-w.png",
        "reviews":  305
    },
    {
        "id":  91,
        "name":  "Твердый дезодорант Део Стик с Алоэ Верa",
        "cat":  "Aloe vera",
        "price":  1030,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/ave83n_01.jpg",
        "reviews":  447
    },
    {
        "id":  92,
        "name":  "Увлажняющий крем для лица",
        "cat":  "Aloe vera",
        "price":  1650,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/ave104_AVE_hydrating_face_cream_01.jpg",
        "reviews":  552
    },
    {
        "id":  93,
        "name":  "Сыворотка для лица с бакучиолом",
        "cat":  "MUST HAVE EDITION",
        "price":  1850,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/mhe09_MHE_Bakuchiol-Oil-Serum_2022_01.jpg",
        "reviews":  323
    },
    {
        "id":  94,
        "name":  "Мужской парфюм m028",
        "cat":  "Для мужчин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/perfume-m.png",
        "reviews":  237
    },
    {
        "id":  95,
        "name":  "Парфюм для женщин w182",
        "cat":  "Для женщин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/w18250_perfume-w.jpg",
        "reviews":  208
    },
    {
        "id":  96,
        "name":  "Мужской парфюм m003",
        "cat":  "Для мужчин",
        "price":  2755,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/m003_02.jpg",
        "reviews":  453
    },
    {
        "id":  97,
        "name":  "Подарочный бумажный пакет - Рождество 2026",
        "cat":  "Рекламная продукция",
        "price":  150,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/156_01.jpg",
        "reviews":  2
    },
    {
        "id":  98,
        "name":  "Рождественский гель для душа m024",
        "cat":  "Для мужчин",
        "price":  775,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/Xmas2026_KAZ_Shower_Gel_e-shop.jpg",
        "reviews":  0
    },
    {
        "id":  99,
        "name":  "БАД «Баночка с Импульсом Женственности»",
        "cat":  "MUST HAVE EDITION",
        "price":  4260,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/mhe22r_01_.jpg",
        "reviews":  0
    },
    {
        "id":  100,
        "name":  "Рождественский гель для душа w111",
        "cat":  "Для женщин",
        "price":  775,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/Xmas2026_KAZ_Shower_Gel_e-shop.jpg",
        "reviews":  0
    },
    {
        "id":  101,
        "name":  "Рождественский гель для душа w117",
        "cat":  "Для женщин",
        "price":  775,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/Xmas2026_KAZ_Shower_Gel_e-shop.jpg",
        "reviews":  0
    },
    {
        "id":  102,
        "name":  "Рождественский гель для душа w171",
        "cat":  "Для женщин",
        "price":  775,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/Xmas2026_KAZ_Shower_Gel_e-shop.jpg",
        "reviews":  0
    },
    {
        "id":  103,
        "name":  "Рождественский гель для душа w182",
        "cat":  "Для женщин",
        "price":  775,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/Xmas2026_KAZ_Shower_Gel_e-shop.jpg",
        "reviews":  0
    },
    {
        "id":  104,
        "name":  "Магнессенс - БАД",
        "cat":  "Vitassens",
        "price":  1345,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/vit11r_01.jpg",
        "reviews":  0
    },
    {
        "id":  105,
        "name":  "Мужской парфюм m051",
        "cat":  "Для мужчин",
        "price":  2930,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/M_051_01.jpg",
        "reviews":  48
    },
    {
        "id":  106,
        "name":  "Мужской парфюм m052",
        "cat":  "Для мужчин",
        "price":  2930,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/M_052_01.jpg",
        "reviews":  21
    },
    {
        "id":  107,
        "name":  "Мужской парфюм m053",
        "cat":  "Для мужчин",
        "price":  2930,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/M_053_01.jpg",
        "reviews":  58
    },
    {
        "id":  108,
        "name":  "Набор пробников — ароматы 2026",
        "cat":  "Для женщин",
        "price":  400,
        "img":  "https://static.essensworld.com/images/f/webp/goods/thumb/sets26_01.jpg",
        "reviews":  169
    }
];

// Общий файл: для браузера (window.PRODUCTS) и для серверной функции оплаты (require)
if (typeof window !== "undefined") window.PRODUCTS = PRODUCTS;
if (typeof module !== "undefined") module.exports = PRODUCTS;
