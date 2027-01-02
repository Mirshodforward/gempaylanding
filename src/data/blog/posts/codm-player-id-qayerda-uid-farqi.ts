// Avtoblogyoz yasagan maqola (2027-01-02). Niyat: O‘zbekistondagi Call of Duty: Mobile (Garena SG/MY) o‘yinchisi CP sotib olishdan oldin o‘yin ichida Player ID’ni topish va uni profil kartasidagi UID hamda nik bilan adashtirmaslikni so‘raydi.
// Faktlar tekshirilgan manbalar:
//   https://support.activision.com/cod-mobile/articles/call-of-duty-mobile-promotions
//   https://support.activision.com/au/en/privacy
//   https://codm.garena.com/

import type { Article } from "../types";

const article: Article = {
  slug: "codm-player-id-qayerda-uid-farqi",
  game: "call-of-duty-mobile",
  type: "howto",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  keywords: ["codm player id qayerda","cod mobile uid farqi","garena player id topish","codm player id va uid farqi","где найти player id cod mobile","cod mobile uid и player id разница","call of duty mobile player id qayerda","codm uid nima","garena codm player id qanday topiladi","чем отличается uid от player id cod mobile","codm player id settings","call of duty mobile uid qayerda"],
  locales: {
    uz: {
      title: "CODM Player ID qayerda: cod mobile UID farqi nimada?",
      metaTitle: "CODM Player ID qayerda: cod mobile UID farqi nimada?",
      metaDescription: "CP uchun botga sozlamalar ichidagi Player ID yuboriladi. Profil kartasidagi uzun son — UID; u buyurtmaga kirmaydi. Xarid uchun Settings’dagi Player ID kerak.",
      excerpt: "CP uchun botga sozlamalar ichidagi Player ID yuboriladi. Profil kartasidagi uzun son — UID; u buyurtmaga kirmaydi. Xarid uchun Settings’dagi Player ID kerak.",
      answer: "CP uchun botga sozlamalar ichidagi Player ID yuboriladi. Profil kartasidagi uzun son — UID; u buyurtmaga kirmaydi. Xarid uchun Settings’dagi Player ID kerak.",
      body: [
        {
          t: "p",
          text: "Profil kartasidagi uzun son emas, sozlamalardagi Player ID kerak. GemPay’ga aynan «Player ID» yuboriladi: u Settings → User Settings ichida, «Legal and Privacy» yonida turadi. CODM Player ID qayerda degan savolga qisqa javob shu; cod mobile UID farqi esa raqam qaysi ekrandan olinganida. Nik esa to‘ldirish to‘g‘riligini ko‘rsatuvchi tekshiruv bo‘lib xizmat qiladi.",
        },
        {
          t: "h2",
          id: "codm-player-id-qayerda-settingsdan",
          text: "CODM Player ID qayerda: Settings’dan nusxalash tartibi",
        },
        {
          t: "p",
          text: "Kerakli maydon o‘yin ichidagi sozlamalarda. Quyidagi tartib Garena SG/MY nashri uchun yozilgan; boshqa nashrlarda menyu nomlari boshqacha bo‘lishi mumkin.",
        },
        {
          t: "list",
          ordered: true,
          items: [
            "Bosh menyuda yuqori o‘ng burchakdagi sozlamalar belgisini bosing.",
            "Ochilgan ro‘yxatdan «User Settings» bandini tanlang.",
            "Ro‘yxatni pastga suring: kerakli qator «Legal and Privacy» yozuvi yonida.",
            "Yonidagi qog‘oz belgisi raqamni nusxalaydi; ko‘z belgisi ekranda ko‘rsatadi.",
            "Nusxani GemPay maydoniga qo‘ying. Yuborishdan oldin ortiqcha bo‘shliq va belgi qolmaganini tekshiring.",
          ],
        },
        {
          t: "p",
          text: "Raqam uzun, shuning uchun qo‘lda termang. Nusxa olish bironta xonani almashtirib yuborish xavfini kamaytiradi. Bot raqamni qabul qilgach, o‘yindagi nikni ko‘rsatadi; to‘lov nik tasdiqlangach boshlanadi.",
        },
        {
          t: "p",
          text: "«User Settings» ko‘rinmasa, interfeys tilini almashtirib ko‘ring. Ba’zi tillarda blok nomi boshqacha yoziladi, lekin raqam sozlamalar ichida qoladi.",
        },
        {
          t: "h2",
          id: "cod-mobile-uid-farqi-nik",
          text: "cod mobile UID farqi: nik, UID va Player ID vazifasi",
        },
        {
          t: "p",
          text: "Bu uch yozuvning vazifasi boshqacha. Taxallus (nik) vaqt o‘tib almashtirilishi va boshqa o‘yinchida uchrab turishi mumkin. UID promo-kod hamda sovrin so‘rovlarida ishlatiladi. Xarid maydonida esa faqat Player ID olinadi.",
        },
        {
          t: "p",
          text: "UID — profil kartasidagi uzun raqam. Activision qo‘llab-quvvatlash sahifasida u nik ostida turadigan, taxminan 20 xonali son deb ta’riflangan (<a href=\"https://support.activision.com/cod-mobile/articles/call-of-duty-mobile-promotions\" target=\"_blank\" rel=\"noopener\">manba</a>). Uni olish uchun bosh menyuda chap yuqoridagi nik ustiga bosing, «Basic» bo‘limiga o‘tib, qog‘oz belgisi orqali nusxalang.",
        },
        {
          t: "p",
          text: "Player ID boshqa joyda: u Settings → User Settings ichida, «Legal and Privacy» yonida turadi. Uzunligi bo‘yicha taxmin qilmang; raqamni nusxalash va nik tekshiruvi ishonchli nazorat.",
        },
        {
          t: "cta",
          text: "O‘yin valyutasi, Stars yoki Premium kerakmi? @Gempayuz_bot — so‘mda, faqat ID yoki @username.",
        },
        {
          t: "h2",
          id: "nik-uid-va-player-id",
          text: "Nik, UID va Player ID: bitta jadvalda",
        },
        {
          t: "table",
          head: [
            "Yozuv",
            "O‘yinda qayerdan olinadi",
            "Nima uchun kerak",
          ],
          rows: [
            [
              "Nik",
              "Bosh menyu, profil kartasi",
              "O‘yinchilar sizni shu nom bilan taniydi; o‘zgaradi va takrorlanishi mumkin",
            ],
            [
              "UID",
              "Profil kartasi, «Basic» bo‘limi",
              "Promo-kod, sovrin va ma’lumot so‘rovlari; taxminan 20 xona",
            ],
            [
              "Player ID",
              "Settings → User Settings, «Legal and Privacy» yonida",
              "CP va boshqa xaridni akkauntga yuborish; bot maydoni",
            ],
          ],
        },
        {
          t: "p",
          text: "Jadvaldan CP buyurtmasi uchun kerakli qator — oxirgisi. Yuqoridagi ikki yozuv o‘yinda ko‘rinib tursa ham xarid formasiga tushmaydi.",
        },
        {
          t: "p",
          text: "Mobile Legends’da User ID va Server ID alohida so‘raladi (<a href=\"/blog/mobile-legends-user-id-server-id-qayerda\">qo‘llanma</a>), PUBG Mobile’da Player ID haqida alohida qo‘llanma bor (<a href=\"/blog/pubg-mobile-player-id-qayerda\">qo‘llanma</a>). Qaysi o‘yin bo‘lmasin, maydon nomi qaysi raqamni talab qilayotganini ko‘rsatadi.",
        },
        {
          t: "h2",
          id: "bitta-profil-misolida-qaysi-raqam",
          text: "Bitta profil misolida: qaysi raqam qayerga ketadi",
        },
        {
          t: "p",
          text: "Shartli misol. Niki «Sniper_uz» bo‘lgan akkauntni olaylik; bu tasvirlangan holat, haqiqiy profil emas.",
        },
        {
          t: "p",
          text: "Bosh menyuning chap tomonida «Sniper_uz» ko‘rinadi. Profil kartasini ochsangiz, nik ostida UID turadi. Sozlamalar ichida esa boshqa son — Player ID. Botga faqat shu ikkinchi son yuboriladi.",
        },
        {
          t: "p",
          text: "Bot «Sniper_uz» deb javob bersa, maydon to‘g‘ri. Boshqa nik chiqsa, raqam qayta nusxalanadi: nusxada xatolik bo‘lishi yoki qurilmada boshqa akkaunt ochiq turgan bo‘lishi mumkin.",
        },
        {
          t: "p",
          text: "Bir telefonda ikki CODM profili bo‘lsa, sozlamalar ekrandagi ochiq akkauntga tegishli. Nusxalashdan oldin bosh menyudagi nikni tekshirib oling, aks holda bot boshqa o‘yinchini ko‘rsatadi.",
        },
        {
          t: "p",
          text: "Do‘stingizga CP olib bermoqchi bo‘lsangiz, undan ham Settings’dagi Player ID so‘raladi, nik yoki profil kartasidagi raqam emas.",
        },
        {
          t: "h2",
          id: "nik-topilmasa-qaysi-qadamni-tekshirish",
          text: "Nik topilmasa: qaysi qadamni tekshirish kerak",
        },
        {
          t: "list",
          items: [
            "Maydonda ortiqcha bo‘shliq yoki belgi qolmaganini ko‘ring.",
            "Akkaunt nashri Garena SG/MY ekaniga ishonch hosil qiling (<a href=\"/blog/call-of-duty-mobile-versiya-tekshirish\">tartib</a>).",
            "Ekranda boshqa CODM profili ochiq emasligini tekshiring.",
            "Player ID’ni Settings’dan qayta nusxalab yuboring.",
            "Bular yordam bermasa, buyurtma raqami bilan <a href=\"https://t.me/StarsPaymeeSupport\" target=\"_blank\" rel=\"noopener\">@StarsPaymeeSupport</a> ga yozing.",
          ],
        },
        {
          t: "p",
          text: "Muvaffaqiyatsiz urinishdan keyin qayta to‘lashdan oldin holat aniqlanadi. Bajarilmagan buyurtma uchun pul 3 ish kuni ichida to‘liq qaytariladi. Hisobga tushib bo‘lgan CP qaytarilmaydi; shuning uchun nik tekshiruvi natijasi kutiladi.",
        },
        {
          t: "h2",
          id: "gempay-qaysi-codm-nashrini-toldiradi",
          text: "GemPay qaysi CODM nashrini to‘ldiradi",
        },
        {
          t: "p",
          text: "Garena’ning rasmiy CODM sahifasi alohida yuritiladi (<a href=\"https://codm.garena.com/\" target=\"_blank\" rel=\"noopener\">codm.garena.com</a>). GemPay faqat Garena SG/MY nashri akkauntlarini to‘ldiradi.",
        },
        {
          t: "p",
          text: "Batafsil tartib alohida maqolada: <a href=\"/blog/call-of-duty-mobile-versiya-tekshirish\">Call of Duty versiya tekshirish</a>.",
        },
        {
          t: "p",
          text: "Global (Activision) akkaunti bor o‘quvchiga bu yerdan CP olish taklif qilinmaydi: bunday akkauntga to‘lov yuborilmaydi. Global uchun rasmiy yo‘l — o‘yin ichidagi do‘kon.",
        },
        {
          t: "p",
          text: "Paketlar va mexanika nashrga qarab farq qilishi mumkin, shuning uchun keyingi qadamlar Garena SG/MY uchun.",
        },
        {
          t: "h2",
          id: "cp-xarid-qilish-qadamlar-ketma",
          text: "CP xarid qilish: qadamlar ketma-ketligi",
        },
        {
          t: "list",
          ordered: true,
          items: [
            "Nashrni aniqlang: akkaunt Garena SG/MY bo‘lishi kerak.",
            "Settings → User Settings orqali Player ID’ni oling va nusxalang.",
            "Raqamni bot maydoniga kiriting; bot ko‘rsatgan nikni o‘yindagi nik bilan solishtiring.",
            "Nik to‘g‘ri chiqsa, paketni tanlang: 114, 230, 460, 690, 1 150, 2 300 va undan yuqori pog‘onalar (GemPay sahifasi, 2026-12-10). Katta pog‘onalarda bonus CP qo‘shilgan va u umumiy balansga tushadi.",
            "To‘lovni so‘mda qiling: UzCard, HUMO, Click, Uzum Bank yoki bot balansi. CP odatda taxminan 3 daqiqada tushadi.",
          ],
        },
        {
          t: "p",
          text: "Paketlar ro‘yxatini provayder yangilab turadi, narx botda ko‘rsatiladi — to‘lashdan oldin botda tekshiring. CP muddatsiz; Battle Pass o‘yin do‘konida CP bilan olinadi.",
        },
        {
          t: "p",
          text: "CP yuborish uchun faqat Player ID kerak. Parol, SMS kod, 2FA kodi yoki akkauntga kirish ma’lumoti hech qachon so‘ralmaydi. Bunday ma’lumot so‘ralsa, yozishmani to‘xtating.",
        },
        {
          t: "p",
          text: "Balans taxminan 3 daqiqada yangilanmasa, buyurtma raqami bilan yordamga yozing.",
        },
        {
          t: "h2",
          id: "xarid-oldidan-qisqa-nazorat",
          text: "Xarid oldidan qisqa nazorat",
        },
        {
          t: "list",
          items: [
            "Maydon nomi «Player ID» ekanini tekshiring.",
            "Raqam Settings’dan olinganini tasdiqlang, profil kartasidan emas.",
            "Bot ko‘rsatgan nik o‘yindagi nik bilan mos kelsin.",
            "Nashr Garena SG/MY bo‘lsin; Global akkaunt uchun bu yo‘l ishlamaydi.",
            "To‘lovdan oldin paket va summani botda ko‘ring.",
          ],
        },
        {
          t: "p",
          text: "<a href=\"/oyinlar/call-of-duty-mobile\">CODM CP paketlari va narxlarini ko‘rish</a> — paketlar va so‘mdagi summalar shu sahifada. Buyurtma <a href=\"https://t.me/Gempayuz_bot?start=g_codm_sgmy\" target=\"_blank\" rel=\"noopener\">@Gempayuz_bot</a> orqali beriladi. To‘liq xarid tartibi <a href=\"/blog/call-of-duty-mobile-cp-sotib-olish\">Call of Duty: Mobile CP sotib olish</a> maqolasida; donat bo‘yicha umumiy qoidalar <a href=\"/blog/oyinlarga-donat-qilish-gempay\">o‘yinlarga donat qilish qo‘llanmasida</a>.",
        },
        {
          t: "sources",
          items: [
            {
              label: "Call of Duty: Mobile Promotions",
              href: "https://support.activision.com/cod-mobile/articles/call-of-duty-mobile-promotions",
            },
            {
              label: "Privacy Portal | Activision Support",
              href: "https://support.activision.com/au/en/privacy",
            },
            {
              label: "Call of Duty: Mobile - Garena",
              href: "https://codm.garena.com/",
            },
          ],
        },
      ],
      faq: [
        {
          q: "Profilimdagi uzun raqammi yoki sozlamalardagi Player ID kerakmi?",
          a: "Sozlamalardagi Player ID kerak. Profil kartasidagi uzun son — UID; u CP buyurtmasiga kiritilmaydi.",
        },
        {
          q: "UID bilan Player ID bir xil narsami?",
          a: "Yo‘q. UID nik ostida turadi va promo-kod hamda sovrin so‘rovlarida so‘raladi. Player ID esa Settings → User Settings ichida bo‘ladi va akkauntga xarid yuborish uchun olinadi.",
        },
        {
          q: "Player ID necha xonali bo‘ladi?",
          a: "Raqam uzun; uni qo‘lda terish o‘rniga nusxalang. Maydon to‘g‘ri to‘ldirilganini bot ko‘rsatgan nik tasdiqlaydi.",
        },
        {
          q: "Settings ichida User Settings topilmasa nima qilish kerak?",
          a: "Interfeys tilini almashtirib ko‘ring va o‘yin versiyasini yangilang: ba’zi lokalizatsiyalarda kerakli blok boshqa nom bilan turadi. Raqam sozlamalar ichida qoladi.",
        },
        {
          q: "Buyurtmaga UID kiritib yuborsam nima bo‘ladi?",
          a: "Nik tekshiruvi o‘tmaydi va buyurtma bajarilmaydi. Raqamni Settings’dan qayta olib, to‘g‘ri Player ID bilan yangi buyurtma bering.",
        },
        {
          q: "Bot ko‘rsatgan nik o‘yindagi nikdan farq qilsa?",
          a: "To‘lamang. Raqam boshqa akkauntga tegishli bo‘lishi mumkin: Player ID’ni Settings’dan qayta nusxalang va qurilmada boshqa profil ochiq emasligini tekshiring.",
        },
        {
          q: "Global akkauntga bu yerdan CP olsa bo‘ladimi?",
          a: "Yo‘q: xizmat faqat Garena SG/MY nashri akkauntlarini to‘ldiradi. Global (Activision) akkaunt uchun CP o‘yin ichidagi do‘kondan olinadi.",
        },
      ],
    },
    ru: {
      title: "Где найти Player ID в CODM: чем отличается UID в Call of Duty: Mobile?",
      metaTitle: "Где найти Player ID в CODM",
      metaDescription: "Для покупки CP боту отправляют Player ID из настроек. Длинное число в карточке профиля — это UID, он в заказ не входит. Для покупки нужен Player ID в Settings.",
      excerpt: "Для покупки CP боту отправляют Player ID из настроек. Длинное число в карточке профиля — это UID, он в заказ не входит. Для покупки нужен Player ID в Settings.",
      answer: "Для покупки CP боту отправляют Player ID из настроек. Длинное число в карточке профиля — это UID, он в заказ не входит. Для покупки нужен Player ID в Settings.",
      body: [
        {
          t: "p",
          text: "Нужен не длинный номер из карточки профиля, а Player ID из настроек. В GemPay отправляют именно «Player ID»: он находится в Settings → User Settings, рядом с «Legal and Privacy». Именно это — короткий ответ на вопрос, где в CODM находится Player ID; разница с UID в Call of Duty: Mobile в том, с какого экрана взят номер. Ник же служит проверкой того, что пополнение уйдёт на верный аккаунт.",
        },
        {
          t: "h2",
          id: "codm-player-id-qayerda-settingsdan",
          text: "Где найти Player ID в CODM: как скопировать его из Settings",
        },
        {
          t: "p",
          text: "Нужное поле — в настройках внутри игры. Порядок ниже описан для издания Garena SG/MY; в других изданиях названия меню могут отличаться.",
        },
        {
          t: "list",
          ordered: true,
          items: [
            "В главном меню нажмите значок настроек в правом верхнем углу.",
            "В открывшемся списке выберите пункт «User Settings».",
            "Пролистайте список вниз: нужная строка — рядом с надписью «Legal and Privacy».",
            "Значок бумаги рядом с ней копирует номер; значок глаза показывает его на экране.",
            "Вставьте копию в поле GemPay. Перед отправкой проверьте, что не осталось лишних пробелов и символов.",
          ],
        },
        {
          t: "p",
          text: "Номер длинный, поэтому не набирайте его вручную. Копирование снижает риск перепутать хотя бы одну цифру. Приняв номер, бот показывает ник из игры; оплата начинается после подтверждения ника.",
        },
        {
          t: "p",
          text: "Если «User Settings» не видно, попробуйте сменить язык интерфейса. В некоторых языках блок называется иначе, но номер остаётся внутри настроек.",
        },
        {
          t: "h2",
          id: "cod-mobile-uid-farqi-nik",
          text: "Чем отличается UID в Call of Duty: Mobile: зачем нужны ник, UID и Player ID",
        },
        {
          t: "p",
          text: "У этих трёх записей разное назначение. Ник со временем можно сменить, и он может встретиться у другого игрока. UID используют в промокодах и заявках на призы. А в поле для покупки принимают только Player ID.",
        },
        {
          t: "p",
          text: "UID — длинный номер в карточке профиля. На странице поддержки Activision он описан как число примерно из 20 знаков, которое находится под ником (<a href=\"https://support.activision.com/cod-mobile/articles/call-of-duty-mobile-promotions\" target=\"_blank\" rel=\"noopener\">источник</a>). Чтобы его получить, нажмите на ник в левом верхнем углу главного меню, перейдите в раздел «Basic» и скопируйте номер через значок бумаги.",
        },
        {
          t: "p",
          text: "Player ID лежит в другом месте: он находится в Settings → User Settings, рядом с «Legal and Privacy». Не угадывайте по длине; надёжный контроль — скопировать номер и сверить ник.",
        },
        {
          t: "cta",
          text: "Нужна игровая валюта, Stars или Premium? @Gempayuz_bot — оплата в сумах, нужен только ID или @username.",
        },
        {
          t: "h2",
          id: "nik-uid-va-player-id",
          text: "Ник, UID и Player ID: в одной таблице",
        },
        {
          t: "table",
          head: [
            "Запись",
            "Где взять в игре",
            "Для чего нужна",
          ],
          rows: [
            [
              "Ник",
              "Главное меню, карточка профиля",
              "Игроки узнают вас по этому имени; меняется и может повторяться",
            ],
            [
              "UID",
              "Карточка профиля, раздел «Basic»",
              "Промокод, призы и запросы данных; примерно 20 знаков",
            ],
            [
              "Player ID",
              "Settings → User Settings, рядом с «Legal and Privacy»",
              "Отправка CP и другой покупки на аккаунт; поле в боте",
            ],
          ],
        },
        {
          t: "p",
          text: "В таблице для заказа CP нужна последняя строка. Две верхние записи, даже если они видны в игре, в форму покупки не попадают.",
        },
        {
          t: "p",
          text: "В Mobile Legends User ID и Server ID запрашивают отдельно (<a href=\"/blog/mobile-legends-user-id-server-id-qayerda\">инструкция</a>), по PUBG Mobile есть отдельная инструкция про Player ID (<a href=\"/blog/pubg-mobile-player-id-qayerda\">инструкция</a>). В любой игре название поля подсказывает, какое число нужно.",
        },
        {
          t: "h2",
          id: "bitta-profil-misolida-qaysi-raqam",
          text: "На примере одного профиля: какое число куда идёт",
        },
        {
          t: "p",
          text: "Условный пример. Возьмём аккаунт с ником «Sniper_uz»; это описанная ситуация, а не реальный профиль.",
        },
        {
          t: "p",
          text: "В левой части главного меню видно «Sniper_uz». Если открыть карточку профиля, под ником будет UID. А в настройках лежит другое число — Player ID. Боту отправляют только второе число.",
        },
        {
          t: "p",
          text: "Если бот отвечает «Sniper_uz», поле заполнено верно. Если показан другой ник, номер копируют заново: в копии могла быть ошибка или на устройстве открыт другой аккаунт.",
        },
        {
          t: "p",
          text: "Когда на одном телефоне два профиля CODM, настройки относятся к тому аккаунту, что открыт на экране. Перед копированием проверьте ник в главном меню, иначе бот покажет другого игрока.",
        },
        {
          t: "p",
          text: "Если вы хотите купить CP другу, у него тоже спрашивают Player ID из Settings, а не ник и не число из карточки профиля.",
        },
        {
          t: "h2",
          id: "nik-topilmasa-qaysi-qadamni-tekshirish",
          text: "Ник не находится: какой шаг проверить",
        },
        {
          t: "list",
          items: [
            "Проверьте, не осталось ли в поле лишних пробелов или символов.",
            "Убедитесь, что версия аккаунта — Garena SG/MY (<a href=\"/blog/call-of-duty-mobile-versiya-tekshirish\">порядок</a>).",
            "Проверьте, что на экране не открыт другой профиль CODM.",
            "Скопируйте Player ID из Settings заново и отправьте его повторно.",
            "Если это не помогло, напишите в <a href=\"https://t.me/StarsPaymeeSupport\" target=\"_blank\" rel=\"noopener\">@StarsPaymeeSupport</a> с номером заказа.",
          ],
        },
        {
          t: "p",
          text: "После неудачной попытки ситуацию выясняют, прежде чем платить снова. За невыполненный заказ деньги возвращают полностью в течение 3 рабочих дней. CP, уже зачисленные на аккаунт, не возвращают; поэтому и дожидаются результата проверки ника.",
        },
        {
          t: "h2",
          id: "gempay-qaysi-codm-nashrini-toldiradi",
          text: "Какие версии CODM пополняет GemPay",
        },
        {
          t: "p",
          text: "У Garena есть отдельная официальная страница CODM (<a href=\"https://codm.garena.com/\" target=\"_blank\" rel=\"noopener\">codm.garena.com</a>). GemPay пополняет только аккаунты издания Garena SG/MY.",
        },
        {
          t: "p",
          text: "Подробный порядок — в отдельной статье: <a href=\"/blog/call-of-duty-mobile-versiya-tekshirish\">Проверка версии Call of Duty</a>.",
        },
        {
          t: "p",
          text: "Читателю с аккаунтом Global (Activision) покупку CP здесь не предлагают: на такой аккаунт платёж не проходит. Официальный путь для Global — магазин внутри игры.",
        },
        {
          t: "p",
          text: "Пакеты и механика могут различаться в зависимости от издания, поэтому дальнейшие шаги — для Garena SG/MY.",
        },
        {
          t: "h2",
          id: "cp-xarid-qilish-qadamlar-ketma",
          text: "Покупка CP: последовательность шагов",
        },
        {
          t: "list",
          ordered: true,
          items: [
            "Определите издание: аккаунт должен быть Garena SG/MY.",
            "Получите Player ID через Settings → User Settings и скопируйте его.",
            "Введите номер в поле бота; сравните показанный ник с ником в игре.",
            "Если ник совпал, выберите пакет: ступени 114, 230, 460, 690, 1 150, 2 300 и выше (страница GemPay, 2026-12-10). В крупных ступенях добавлен бонусный CP, и он попадает на общий баланс.",
            "Оплатите в сумах: UzCard, HUMO, Click, Uzum Bank или баланс бота. CP обычно приходят примерно за 3 минуты.",
          ],
        },
        {
          t: "p",
          text: "Список пакетов провайдер обновляет, цена указана в боте — проверьте её в боте перед оплатой. CP не сгорают; Battle Pass берут за CP в игровом магазине.",
        },
        {
          t: "p",
          text: "Для отправки CP нужен только Player ID. Пароль, SMS-код, код 2FA или данные для входа в аккаунт никогда не спрашивают. Если такое просят, прекратите переписку.",
        },
        {
          t: "p",
          text: "Если баланс не обновился примерно за 3 минуты, напишите в поддержку с номером заказа.",
        },
        {
          t: "h2",
          id: "xarid-oldidan-qisqa-nazorat",
          text: "Короткая проверка перед покупкой",
        },
        {
          t: "list",
          items: [
            "Проверьте, что поле называется «Player ID».",
            "Убедитесь, что номер взят из Settings, а не из карточки профиля.",
            "Ник, который показал бот, должен совпадать с ником в игре.",
            "Издание должно быть Garena SG/MY; для аккаунта Global этот путь не работает.",
            "Перед оплатой посмотрите пакет и сумму в боте.",
          ],
        },
        {
          t: "p",
          text: "<a href=\"/oyinlar/call-of-duty-mobile\">Посмотреть пакеты CODM CP и цены</a> — пакеты и суммы в сумах на этой странице. Заказ оформляют через <a href=\"https://t.me/Gempayuz_bot?start=g_codm_sgmy\" target=\"_blank\" rel=\"noopener\">@Gempayuz_bot</a>. Полный порядок покупки — в статье <a href=\"/blog/call-of-duty-mobile-cp-sotib-olish\">Покупка CP в Call of Duty: Mobile</a>; общие правила доната — в <a href=\"/blog/oyinlarga-donat-qilish-gempay\">руководстве по донату в игры</a>.",
        },
        {
          t: "sources",
          items: [
            {
              label: "Call of Duty: Mobile Promotions",
              href: "https://support.activision.com/cod-mobile/articles/call-of-duty-mobile-promotions",
            },
            {
              label: "Privacy Portal | Activision Support",
              href: "https://support.activision.com/au/en/privacy",
            },
            {
              label: "Call of Duty: Mobile - Garena",
              href: "https://codm.garena.com/",
            },
          ],
        },
      ],
      faq: [
        {
          q: "Нужен длинный номер из моего профиля или Player ID из настроек?",
          a: "Нужен Player ID из настроек. Длинное число в карточке профиля — это UID, его в заказ на CP не вводят.",
        },
        {
          q: "UID и Player ID — это одно и то же?",
          a: "Нет. UID находится под ником, его спрашивают в промокодах и заявках на призы. Player ID лежит в Settings → User Settings, и его берут, чтобы отправить покупку на аккаунт.",
        },
        {
          q: "Сколько знаков в Player ID?",
          a: "Номер длинный, поэтому не набирайте его вручную, а скопируйте. Что поле заполнено верно, подтверждает ник, который показал бот.",
        },
        {
          q: "Что делать, если внутри Settings нет User Settings?",
          a: "Попробуйте сменить язык интерфейса и обновить версию игры: в некоторых локализациях нужный блок называется иначе. Номер остаётся внутри настроек.",
        },
        {
          q: "Что будет, если в заказ ввести UID?",
          a: "Проверка ника не пройдёт, и заказ не выполнят. Возьмите номер из Settings заново и оформите новый заказ с правильным Player ID.",
        },
        {
          q: "Что делать, если ник, показанный ботом, отличается от ника в игре?",
          a: "Не платите. Номер может относиться к другому аккаунту: скопируйте Player ID из Settings ещё раз и проверьте, что на устройстве не открыт другой профиль.",
        },
        {
          q: "Можно ли купить CP отсюда на аккаунт Global?",
          a: "Нет: сервис пополняет только аккаунты издания Garena SG/MY. Для аккаунта Global (Activision) CP берут в магазине внутри игры.",
        },
      ],
    },
  },
};

export default article;
