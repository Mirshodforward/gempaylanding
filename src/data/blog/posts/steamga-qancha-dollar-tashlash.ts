// Avtoblogyoz yasagan maqola (2026-12-20). Niyat: Steam o‘yinchisi «steamga qancha dollar tashlash» deb qidirib, o‘yin va DLC narxidan mavjud balansini ayirgach, qancha dollar qo‘shishi va xariddan keyin qancha pul qolishini bilmoqchi.
// Faktlar tekshirilgan manbalar:
//   https://store.steampowered.com/steamaccount/addfunds
//   https://store.steampowered.com/

import type { Article } from "../types";

const article: Article = {
  slug: "steamga-qancha-dollar-tashlash",
  game: "steam",
  type: "howto",
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  keywords: ["steamga qancha dollar tashlash","steam balans yetmayapti","steam oyin kalkulyator","Steam hamyoniga qancha pul tashlash kerak","Steam o‘yin va DLC narxini hisoblash","Steam balansini dollarda to‘ldirish","Steam xariddan keyingi qoldiq","сколько долларов закинуть на Steam","не хватает баланса Steam на игру","калькулятор пополнения Steam","как рассчитать стоимость игры и DLC в Steam","сколько останется на кошельке Steam после покупки"],
  locales: {
    uz: {
      title: "Steam’ga qancha dollar tashlash kerak? O‘yin va DLC uchun hisob",
      metaTitle: "Steam’ga qancha dollar tashlash kerak? O‘yin",
      metaDescription: "O‘yin $14.99, DLC $4.49 va balans $3.40 bo‘lsa, $16.08 yetishmaydi. Steam hamyoniga $17 qo‘sha olsangiz, xariddan keyin $0.92 qoladi.",
      excerpt: "O‘yin $14.99, DLC $4.49 va balans $3.40 bo‘lsa, $16.08 yetishmaydi. Steam hamyoniga $17 qo‘sha olsangiz, xariddan keyin $0.92 qoladi.",
      answer: "O‘yin $14.99, DLC $4.49 va balans $3.40 bo‘lsa, $16.08 yetishmaydi. Steam hamyoniga $17 qo‘sha olsangiz, xariddan keyin $0.92 qoladi.",
      body: [
        {
          t: "p",
          text: "O‘yin $14.99, balansingiz $3.40 bo‘lsa, <strong>$11.59 qo‘shish yetadi</strong>. Bot kasr summani qabul qilsa, shuncha kiriting. Faqat butun dollar tanlansa, $12 qo‘shganda $0.41 qoladi. Steam’ga qancha dollar tashlash kerakligini hisoblayotganda o‘yin bilan birga olmoqchi bo‘lgan qo‘shimcha kontentingiz (DLC) narxini ham hisobga oling.",
        },
        {
          t: "h2",
          id: "steamga-qancha-dollar-tashlash-kerakligini",
          text: "Steam’ga qancha dollar tashlash kerakligini o‘yin va DLC narxidan hisoblash",
        },
        {
          t: "p",
          text: "Masalan, jamoadoshingiz bilan yangi o‘yin sotib olmoqchisiz. Asosiy o‘yin $14.99 turadi. Sizga yana $4.49 lik DLC ham kerak. Steam hamyoningizda avvalgi xariddan $3.40 qolgan.",
        },
        {
          t: "p",
          text: "Faqat o‘yinga qancha pul yetishmasligini bitta amal bilan topasiz.",
        },
        {
          t: "p",
          text: "<strong>$14.99 − $3.40 = $11.59.</strong>",
        },
        {
          t: "p",
          text: "DLC ham xarid ro‘yxatida bo‘lsa, avval ikkala narxni qo‘shing. Keyin hamyondagi pulni ayiring.",
        },
        {
          t: "list",
          items: [
            "O‘yin va DLC narxi jami $14.99 + $4.49 = $19.48.",
            "Hamyondagi $3.40 ni ayirganda $19.48 − $3.40 = $16.08.",
          ],
        },
        {
          t: "p",
          text: "Demak, ikkala xarid uchun <strong>$16.08 yetishmaydi</strong>. Asosiy o‘yin sizda avvaldan bo‘lsa, faqat DLC narxidan balansni ayirasiz.",
        },
        {
          t: "table",
          head: [
            "Xarid tarkibi",
            "Jami narx",
            "Hamyonda bor",
            "Qo‘shish kerak",
          ],
          rows: [
            [
              "Faqat o‘yin",
              "$14.99",
              "$3.40",
              "$11.59",
            ],
            [
              "O‘yin va DLC",
              "$19.48",
              "$3.40",
              "$16.08",
            ],
            [
              "Faqat DLC",
              "$4.49",
              "$3.40",
              "$1.09",
            ],
          ],
        },
        {
          t: "p",
          text: "Jadvalning har bir qatorida xaridni bir xil $3.40 balans bilan boshlaysiz. O‘yin va DLC uchun alohida hisoblangan $11.59 va $1.09 ni qo‘shib yuborsangiz, $12.68 chiqadi. Bunda hamyondagi pulni ikki marta ayirgan bo‘lasiz. Xaridga yana $3.40 yetmaydi.",
        },
        {
          t: "note",
          tone: "info",
          text: "Maqoladagi dollar summalari shartli hisob misollaridir. O‘yinning amaldagi narxini Steam’da, to‘ldirish uchun mavjud miqdorlarni GemPay botida tekshiring.",
        },
        {
          t: "h2",
          id: "xarid-royxatiga-qaysi-narxlarni-yozish",
          text: "Xarid ro‘yxatiga qaysi narxlarni yozish kerak?",
        },
        {
          t: "p",
          text: "Hisobni o‘yin sotib oladigan akkauntingizga kirib boshlang. Bir kompyuterdan bir nechta odam foydalansa, ayniqsa, qaysi akkaunt ochiq turganiga e’tibor bering.",
        },
        {
          t: "list",
          ordered: true,
          items: [
            "<a href=\"https://store.steampowered.com/\" target=\"_blank\" rel=\"noopener\">Steam do‘koniga</a> kiring va kerakli o‘yinni toping.",
            "O‘yin sahifasida ayni paytda sizga ko‘rsatilayotgan xarid narxini yozib oling. Chegirma amal qilayotgan bo‘lsa, hisobga chegirmali narxni kiriting.",
            "Kerakli DLC narxini tekshiring. Avvaldan sotib olgan o‘yinlaringizga qo‘shimchalarni «DLC for Your Games» bo‘limidan ham qidirishingiz mumkin.",
            "<a href=\"https://store.steampowered.com/steamaccount/addfunds\" target=\"_blank\" rel=\"noopener\">Steam hamyoni sahifasini</a> ochib, joriy balansingizni ko‘ring. Balansni ko‘rish uchun akkauntga kirgan bo‘lishingiz kerak.",
            "Narxlar va balans bir xil valyutada ko‘rsatilganiga ishonch hosil qiling. Tanlangan xaridlar summasidan balansni ayiring.",
          ],
        },
        {
          t: "p",
          text: "Steam do‘konida odatiy va chegirmali narxlar alohida ko‘rsatiladi. Hamyonni to‘ldirish sahifasidagi tugma «Add funds» deb nomlanadi. Bu ma’lumotlar tekshirilgan sana — 2026-12-20.",
        },
        {
          t: "p",
          text: "O‘yin narxi dollarda, hamyoningizdagi pul yevroda ko‘rinsa, ularni to‘g‘ridan-to‘g‘ri ayirmang. Quyidagi hisoblar dollar hamyoniga tegishli.",
        },
        {
          t: "p",
          text: "Hamyondagi pulni qayerda ishlatish mumkinligi <a href=\"/blog/steam-hamyoni-nima-va-somda-toldirish\">Steam hamyoni va uni so‘mda to‘ldirish qo‘llanmasida</a> tushuntirilgan.",
        },
        {
          t: "cta",
          text: "O‘yin valyutasi, Stars yoki Premium kerakmi? @Gempayuz_bot — so‘mda, faqat ID yoki @username.",
        },
        {
          t: "h2",
          id: "16-08-yetishmasa-16-yoki",
          text: "$16.08 yetishmasa, $16 yoki $17 qo‘shish kerakmi?",
        },
        {
          t: "p",
          text: "$16 qo‘shsangiz, sakkiz sent yetmaydi. $17 qo‘shish mumkin bo‘lsa, o‘yin va DLC xarididan keyin $0.92 qoladi. Bot aynan $16.08 kiritishga ruxsat bersa, xaridga yetadigan summani sentigacha tanlashingiz mumkin.",
        },
        {
          t: "p",
          text: "To‘ldirish miqdorini tanlashdan oldin qoldiqni hisoblang.",
        },
        {
          t: "p",
          text: "<strong>Hozirgi balans + qo‘shiladigan summa − jami xarid narxi = qoldiq.</strong>",
        },
        {
          t: "p",
          text: "Misolimizda boshlang‘ich balans $3.40. O‘yin va DLC birgalikda $19.48 turadi.",
        },
        {
          t: "table",
          head: [
            "Qo‘shiladigan summa",
            "Xarid oldidan balans",
            "Xarid natijasi",
          ],
          rows: [
            [
              "$16",
              "$19.40",
              "$0.08 yetishmaydi",
            ],
            [
              "$16.08",
              "$19.48",
              "$0.00 qoladi",
            ],
            [
              "$17",
              "$20.40",
              "$0.92 qoladi",
            ],
          ],
        },
        {
          t: "h3",
          text: "Botda summani o‘zingiz kiritsangiz",
        },
        {
          t: "p",
          text: "Avval hisoblangan $16.08 ni kiritish mumkinligini tekshiring. Bot faqat butun dollarni qabul qilsa, kamomadni yuqoriga yaxlitlang. Sakkiz sent kichik farq bo‘lsa ham, $16 bilan xaridga pul yetmaydi.",
        },
        {
          t: "h3",
          text: "Botda tayyor miqdorlar berilsa",
        },
        {
          t: "p",
          text: "Ro‘yxatdan $16.08 ga teng yoki undan katta eng kichik miqdorni izlang. Qancha pul ortishini bilish uchun tanlangan summadan $16.08 ni ayiring.",
        },
        {
          t: "p",
          text: "Masalan, $17 tanlash mumkin bo‘lsa, $17 − $16.08 = $0.92 qoladi. Bu usul bilan hamyonning boshlang‘ich balansini qayta hisoblamasdan bir nechta variantni solishtira olasiz.",
        },
        {
          t: "p",
          text: "GemPay’da kasr summa kiritish imkoniyati, dollar qadami va amaldagi chegaralarni botda tekshiring. Steam’dagi «Add funds» sahifasi GemPay’da qaysi miqdorlarni tanlash mumkinligini ko‘rsatmaydi.",
        },
        {
          t: "h2",
          id: "oyinni-hozir-dlcni-keyin-olsangiz",
          text: "O‘yinni hozir, DLC’ni keyin olsangiz, hisob qanday o‘zgaradi?",
        },
        {
          t: "p",
          text: "Aytaylik, avval o‘yinning o‘zini olib, qo‘shimcha kontent kerakligini keyin hal qilmoqchisiz. Boshlang‘ich balansingiz $3.40. O‘yin uchun $12 qo‘shish mumkin deb olamiz.",
        },
        {
          t: "list",
          items: [
            "Hamyonga pul tushgach, $3.40 + $12 = $15.40 bo‘ladi.",
            "O‘yinga $14.99 sarflaysiz va $0.41 qoladi.",
            "Keyin $4.49 lik DLC olishga qaror qilsangiz, $4.49 − $0.41 = $4.08 kerak bo‘ladi.",
          ],
        },
        {
          t: "p",
          text: "Ikkinchi xarid uchun hisobni yangidan boshlaysiz. Dastlabki $3.40 o‘rniga o‘yinni olgandan keyin qolgan $0.41 ni yozing.",
        },
        {
          t: "p",
          text: "Endi ikkala xaridni oldindan rejalashtirgan holat bilan solishtiring. Quyidagi misolda har safar faqat butun dollar qo‘shish mumkin deb faraz qilamiz.",
        },
        {
          t: "table",
          head: [
            "Xarid rejasi",
            "Birinchi to‘ldirish",
            "Ikkinchi to‘ldirish",
            "Yakuniy qoldiq",
          ],
          rows: [
            [
              "O‘yin va DLC uchun birdan",
              "$17",
              "Kerak emas",
              "$0.92",
            ],
            [
              "Avval o‘yin, keyin DLC",
              "$12",
              "$5",
              "$0.92",
            ],
          ],
        },
        {
          t: "p",
          text: "Bu misolda ikkala yo‘l bilan ham jami $17 qo‘shasiz. Farqi shundaki, DLC olishga hali qaror qilmagan bo‘lsangiz, dastlab o‘yin uchun yetadigan summa bilan cheklanasiz.",
        },
        {
          t: "p",
          text: "DLC narxi keyinchalik o‘zgarsa, ikkinchi to‘ldirish miqdori ham o‘zgaradi. Shu sababli oldindan yozib qo‘ygan summani xarid kuni yana tekshiring.",
        },
        {
          t: "h2",
          id: "kerakli-dollar-uchun-kartada-qancha",
          text: "Kerakli dollar uchun kartada qancha so‘m bo‘lishi kerak?",
        },
        {
          t: "p",
          text: "GemPay’da <strong>so‘mdagi summa va kurs botda ko‘rsatiladi</strong>. Dollar hamyoniga tanlangan USD miqdori to‘liq tushadi. Kurs buyurtma yaratilgan paytda shu buyurtma uchun belgilanadi.",
        },
        {
          t: "p",
          text: "Masalan, hisobingiz bo‘yicha $16.08 yetishmaydi, lekin botda sizga mos miqdor $17 bo‘ldi. Kartangizdagi pulni tekshirishda aynan $17 uchun ko‘rsatilgan so‘m summasiga qarang.",
        },
        {
          t: "list",
          ordered: true,
          items: [
            "<a href=\"https://t.me/Gempayuz_bot?start=g_steam\" target=\"_blank\" rel=\"noopener\">GemPay botining Steam bo‘limini</a> oching.",
            "Steam loginingizni (account name) kiriting. Uni akkauntingizdagi yozuv bilan harfma-harf solishtiring.",
            "Botdagi mavjud miqdorlar yoki kiritish chegaralarini tekshirib, xaridga yetadigan dollar summasini tanlang.",
            "So‘mdagi yakuniy summani kartangizdagi mablag‘ bilan solishtiring. Xariddan keyin hamyonda qancha dollar qolishini ham hisoblang.",
            "Login va dollar miqdorini qayta tekshirib, mavjud usul bilan to‘lang. Karta o‘tkazmasida aynan bot ko‘rsatgan summani yuboring.",
          ],
        },
        {
          t: "p",
          text: "GemPay’da UzCard, HUMO, Click, Uzum Bank yoki bot balansidan foydalanish mumkin. Katta summali buyurtmalarda faqat karta o‘tkazmasi mavjud.",
        },
        {
          t: "p",
          text: "<strong>Steam loginini kiritishda ehtiyot bo‘ling.</strong> Bot loginning yozilish formatini tekshiradi, o‘yinchi nikini ko‘rsatmaydi. Boshqa odamning mavjud loginini kiritsangiz, uning hisobiga tushgan pul qaytarilmaydi.",
        },
        {
          t: "p",
          text: "Profilingizdagi nom bilan loginni adashtirsangiz, <a href=\"/blog/steam-login-qayerda-account-name\">Steam account name qayerda turishini</a> tekshiring. Hamyonni to‘ldirish uchun parol yoki Steam Guard kodi so‘ralmaydi. Steam Guard’ni o‘chirmang.",
        },
        {
          t: "p",
          text: "<a href=\"/oyinlar/steam\">Steam hamyonini so‘mda to‘ldirish</a>",
        },
        {
          t: "h2",
          id: "hisoblangan-pul-xaridga-yetmasa-nimani",
          text: "Hisoblangan pul xaridga yetmasa, nimani tekshirish kerak?",
        },
        {
          t: "p",
          text: "Avval hamyonga qancha pul tushganini aniqlang. Keyin o‘yin va DLC narxlarini dastlabki hisobingiz bilan solishtiring. Shu tartibda pul yetishmasligining sababini ajratish osonroq.",
        },
        {
          t: "h3",
          text: "Hamyon to‘ldi, lekin xaridga pul kam",
        },
        {
          t: "p",
          text: "Masalan, $3.40 ustiga $17 qo‘shdingiz. Hamyonda kutilgan $20.40 turibdi. O‘yin narxi $14.99 bo‘lib qolgan, DLC esa shartli ravishda $4.49 dan $5.49 ga o‘zgargan.",
        },
        {
          t: "p",
          text: "Yangi xarid summasi $14.99 + $5.49 = $20.48 bo‘ladi. Endi $20.40 balans bilan sakkiz sent yetishmaydi.",
        },
        {
          t: "p",
          text: "Bunday vaziyatda quyidagilarni tekshiring.",
        },
        {
          t: "list",
          items: [
            "O‘yinga chegirma hali ham amal qilyaptimi?",
            "Hisobga kiritgan DLC bilan hozir tanlaganingiz bir xilmi?",
            "Xarid ro‘yxatiga qo‘shimcha DLC qo‘shilganmi?",
            "Dastlabki hisobdan keyin hamyondan boshqa xarid uchun pul sarfladingizmi?",
          ],
        },
        {
          t: "p",
          text: "DLC’ni keyinroq olishga qaror qilsangiz, uning narxini jami summadan chiqaring. Qolgan xaridga balansingiz yetarli bo‘lsa, yana pul qo‘shishga hojat yo‘q.",
        },
        {
          t: "h3",
          text: "Hamyon balansi o‘zgarmadi",
        },
        {
          t: "p",
          text: "Qayta to‘lashga shoshilmang. GemPay botidagi «Tarix» bo‘limini ochib, buyurtma holatini ko‘ring. «To‘landi, jarayonda» yoki «Bajarildi» yozuvi chiqsa, <a href=\"/blog/steam-balansi-tushmadi-nima-qilish\">Steam balansi tushmaganda bajariladigan tekshiruvlar</a> bilan tanishing.",
        },
        {
          t: "p",
          text: "Muammo hal bo‘lmasa, buyurtma raqami bilan <a href=\"https://t.me/StarsPaymeeSupport\" target=\"_blank\" rel=\"noopener\">GemPay yordam xizmatiga</a> yozing.",
        },
        {
          t: "h2",
          id: "xariddan-keyin-hamyonda-qancha-pul",
          text: "Xariddan keyin hamyonda qancha pul qoladi?",
        },
        {
          t: "p",
          text: "O‘yin va DLC’ni alohida sotib olayotgan bo‘lsangiz, har bir xariddan keyingi qoldiqni oldindan hisoblab qo‘yishingiz mumkin. Masalan, hamyonga $17 tushganidan keyin balansingiz $20.40 bo‘ldi.",
        },
        {
          t: "table",
          head: [
            "Amal",
            "Hamyonda qoladi",
          ],
          rows: [
            [
              "To‘ldirishdan keyin",
              "$20.40",
            ],
            [
              "$14.99 lik o‘yinni olgach",
              "$5.41",
            ],
            [
              "$4.49 lik DLC’ni olgach",
              "$0.92",
            ],
          ],
        },
        {
          t: "p",
          text: "Qolgan $0.92 ni shu akkauntdagi keyingi xarid uchun hisobga olishingiz mumkin. Steam hamyonidagi pul boshqa akkauntga o‘tkazilmaydi va naqdga qaytarilmaydi.",
        },
        {
          t: "p",
          text: "Misolimizdagi ikkala xaridga $16.08 qo‘shish yetadi. Agar botda $17 tanlasangiz, $0.92 ortadi. O‘zingiz hisoblagan summani <a href=\"https://t.me/Gempayuz_bot?start=g_steam\" target=\"_blank\" rel=\"noopener\">Steam hamyonini so‘mda to‘ldirish</a> bo‘limidagi miqdorlar bilan solishtirib, to‘lovdan oldin qoldiqni tekshiring.",
        },
        {
          t: "sources",
          items: [
            {
              label: "Steam Wallet - Add Funds",
              href: "https://store.steampowered.com/steamaccount/addfunds",
            },
            {
              label: "Welcome to Steam",
              href: "https://store.steampowered.com/",
            },
          ],
        },
      ],
      faq: [
        {
          q: "O‘yin $14.99, balansim $3.40. Qancha to‘ldirsam yetadi?",
          a: "Kamomad $11.59. Bot shu miqdorni qabul qilsa, xariddan keyin balans nol bo‘ladi. Butun dollar bilan $12 qo‘shsangiz, $0.41 ortadi.",
        },
        {
          q: "O‘yin $14.99, DLC $4.49 bo‘lsa, $17 qo‘shganimdan keyin qancha qoladi?",
          a: "Dastlab hamyoningizda $3.40 bo‘lsa, to‘ldirgach $20.40 yig‘iladi. Ikkala xaridga $19.48 sarflaysiz va $0.92 qoladi.",
        },
        {
          q: "O‘yin menda bor. DLC uchun ham asosiy o‘yin narxini hisoblaymanmi?",
          a: "Faqat sotib olmoqchi bo‘lgan qo‘shimchangiz narxini hisoblang. Masalan, DLC $4.49 tursa, $3.40 balans bilan yana $1.09 kerak bo‘ladi.",
        },
        {
          q: "Bir nechta DLC olsam, balansni har biridan ayirish kerakmi?",
          a: "Barcha tanlangan DLC narxlarini jamlang va hamyondagi mablag‘ni jami summadan bir marta ayiring. Aks holda bir xil pulni bir necha xaridga sarflash mumkin deb hisoblab qo‘yasiz.",
        },
        {
          q: "O‘yinni olganimdan keyin $0.41 qoldi. $4.49 lik DLC uchun $4 yetadimi?",
          a: "$4 qo‘shsangiz, balans $4.41 bo‘ladi va sakkiz sent yetmaydi. Kerakli summa $4.08, faqat butun dollar qabul qilinsa, $5 varianti mavjudligini tekshiring.",
        },
        {
          q: "Botda tayyor summalar chiqsa, qaysi birini tanlagan ma’qul?",
          a: "Kamomadni to‘liq qoplaydigan eng kichik miqdorni toping. Undan yetishmayotgan dollarni ayirsangiz, xariddan qancha pul ortishini bilasiz.",
        },
        {
          q: "O‘yin va DLC uchun dollarni alohida to‘ldirsam, ko‘proq pul ketadimi?",
          a: "Bu tanlash mumkin bo‘lgan miqdorlar va xarid paytidagi narxlarga bog‘liq. Maqoladagi shartli misolda $12 va $5 ni alohida qo‘shish ham, birdan $17 qo‘shish ham bir xil $0.92 qoldiq beradi. So‘mdagi xarajatni har bir buyurtma uchun botda tekshiring.",
        },
      ],
    },
    ru: {
      title: "На сколько долларов пополнить кошелёк Steam для покупки игры и DLC?",
      metaTitle: "На сколько долларов пополнить кошелёк Steam для покупки",
      metaDescription: "Если игра стоит 14,99 $, а DLC — 4,49 $, при балансе 3,40 $ не хватает 16,08 $. При пополнении кошелька Steam на 17 $ после покупки останется 0,92 $.",
      excerpt: "Если игра стоит 14,99 $, а DLC — 4,49 $, при балансе 3,40 $ не хватает 16,08 $. При пополнении кошелька Steam на 17 $ после покупки останется 0,92 $.",
      answer: "Если игра стоит 14,99 $, а DLC — 4,49 $, при балансе 3,40 $ не хватает 16,08 $. При пополнении кошелька Steam на 17 $ после покупки останется 0,92 $.",
      body: [
        {
          t: "p",
          text: "Если игра стоит 14,99 $, а в кошельке Steam у вас 3,40 $, <strong>достаточно пополнить баланс на 11,59 $</strong>. Введите эту сумму, если бот принимает доллары с центами. Если доступны только целые доллары, при пополнении на 12 $ у вас останется 0,41 $. Планируете купить ещё и дополнение (DLC)? Тогда включите его стоимость в расчёт до пополнения кошелька.",
        },
        {
          t: "h2",
          id: "steamga-qancha-dollar-tashlash-kerakligini",
          text: "Как рассчитать сумму пополнения Steam для игры и DLC",
        },
        {
          t: "p",
          text: "Допустим, вы с другом решили купить новую игру, чтобы играть вместе. Сама игра стоит 14,99 $. Вы хотите взять ещё и DLC за 4,49 $. С прошлой покупки в кошельке Steam осталось 3,40 $.",
        },
        {
          t: "p",
          text: "Чтобы узнать, сколько не хватает на саму игру, вычтите из её цены текущий баланс.",
        },
        {
          t: "p",
          text: "<strong>14,99 $ − 3,40 $ = 11,59 $.</strong>",
        },
        {
          t: "p",
          text: "Если собираетесь купить и дополнение, сначала сложите обе цены. Затем вычтите деньги, которые уже есть в кошельке.",
        },
        {
          t: "list",
          items: [
            "Игра вместе с DLC стоит 14,99 $ + 4,49 $ = 19,48 $.",
            "С учётом остатка в кошельке нужно добавить 19,48 $ − 3,40 $ = 16,08 $.",
          ],
        },
        {
          t: "p",
          text: "На обе покупки <strong>не хватает 16,08 $</strong>. Если основная игра у вас уже есть, вычитайте баланс только из стоимости дополнения.",
        },
        {
          t: "table",
          head: [
            "Что покупаете",
            "Общая стоимость",
            "В кошельке",
            "Сколько добавить",
          ],
          rows: [
            [
              "Только игру",
              "14,99 $",
              "3,40 $",
              "11,59 $",
            ],
            [
              "Игру и DLC",
              "19,48 $",
              "3,40 $",
              "16,08 $",
            ],
            [
              "Только DLC",
              "4,49 $",
              "3,40 $",
              "1,09 $",
            ],
          ],
        },
        {
          t: "p",
          text: "Каждая строка таблицы — отдельный вариант покупки с одинаковым начальным балансом в 3,40 $. Если сложить недостающие суммы для игры и DLC, получится 11,59 $ + 1,09 $ = 12,68 $. В таком расчёте вы дважды вычли один и тот же остаток. В итоге на покупку не хватит ровно 3,40 $.",
        },
        {
          t: "note",
          tone: "info",
          text: "Все суммы в долларах приведены для примера. Актуальную цену игры смотрите в Steam, а доступные суммы пополнения — в боте GemPay.",
        },
        {
          t: "h2",
          id: "xarid-royxatiga-qaysi-narxlarni-yozish",
          text: "Какие цены брать для расчёта?",
        },
        {
          t: "p",
          text: "Сначала войдите в тот аккаунт Steam, на котором собираетесь купить игру. Если за одним компьютером играют несколько человек, проверьте, чей аккаунт сейчас открыт.",
        },
        {
          t: "list",
          ordered: true,
          items: [
            "Зайдите в <a href=\"https://store.steampowered.com/\" target=\"_blank\" rel=\"noopener\">магазин Steam</a> и найдите нужную игру.",
            "Запишите цену, по которой её можно купить сейчас. Если действует скидка, используйте цену со скидкой.",
            "Уточните стоимость нужного DLC. Дополнения к играм, которые у вас уже есть, можно поискать в разделе «DLC for Your Games».",
            "Откройте <a href=\"https://store.steampowered.com/steamaccount/addfunds\" target=\"_blank\" rel=\"noopener\">страницу кошелька Steam</a> и посмотрите текущий баланс. Чтобы увидеть остаток, нужно войти в аккаунт.",
            "Убедитесь, что цены и баланс указаны в одной валюте. Сложите стоимость выбранных товаров и вычтите остаток в кошельке.",
          ],
        },
        {
          t: "p",
          text: "В магазине Steam обычная цена и цена со скидкой отображаются отдельно. Кнопка на странице пополнения кошелька называется «Add funds». Проверено 20 декабря 2026 года.",
        },
        {
          t: "p",
          text: "Если цена игры указана в долларах, а баланс кошелька — в евро, напрямую вычитать одну сумму из другой нельзя. Все расчёты ниже относятся к долларовому кошельку.",
        },
        {
          t: "p",
          text: "О том, на что можно потратить деньги с баланса, читайте в <a href=\"/blog/steam-hamyoni-nima-va-somda-toldirish\">руководстве по кошельку Steam и пополнению в сумах</a>.",
        },
        {
          t: "cta",
          text: "Нужна игровая валюта, Stars или Premium? @Gempayuz_bot — оплата в сумах, нужен только ID или @username.",
        },
        {
          t: "h2",
          id: "16-08-yetishmasa-16-yoki",
          text: "Если не хватает 16,08 $, пополнять на 16 $ или на 17 $?",
        },
        {
          t: "p",
          text: "Если добавить 16 $, до нужной суммы не хватит восьми центов. Если доступно пополнение на 17 $, после покупки игры и DLC останется 0,92 $. А если бот позволяет ввести ровно 16,08 $, можно пополнить кошелёк с точностью до цента.",
        },
        {
          t: "p",
          text: "Чтобы выбрать сумму пополнения, заранее рассчитайте остаток по формуле.",
        },
        {
          t: "p",
          text: "<strong>Текущий баланс + сумма пополнения − стоимость всех покупок = остаток.</strong>",
        },
        {
          t: "p",
          text: "В нашем примере на балансе есть 3,40 $, а игра с дополнением стоит 19,48 $.",
        },
        {
          t: "table",
          head: [
            "Сумма пополнения",
            "Баланс перед покупкой",
            "Хватит ли денег",
          ],
          rows: [
            [
              "16 $",
              "19,40 $",
              "Не хватит 0,08 $",
            ],
            [
              "16,08 $",
              "19,48 $",
              "Останется 0,00 $",
            ],
            [
              "17 $",
              "20,40 $",
              "Останется 0,92 $",
            ],
          ],
        },
        {
          t: "h3",
          text: "Если сумму можно ввести вручную",
        },
        {
          t: "p",
          text: "Проверьте, получится ли указать рассчитанные 16,08 $. Если бот принимает только целые доллары, округлите недостающую сумму вверх. Даже при такой небольшой разнице, как восемь центов, пополнения на 16 $ для покупки не хватит.",
        },
        {
          t: "h3",
          text: "Если бот предлагает готовые суммы",
        },
        {
          t: "p",
          text: "Найдите в списке самую маленькую сумму, которая равна 16,08 $ или превышает её. Чтобы узнать будущий остаток, вычтите из выбранной суммы 16,08 $.",
        },
        {
          t: "p",
          text: "Например, если доступно пополнение на 17 $, в кошельке останется 17 $ − 16,08 $ = 0,92 $. Так можно сравнить несколько вариантов, не возвращаясь каждый раз к расчёту начального баланса.",
        },
        {
          t: "p",
          text: "Можно ли ввести сумму с центами, с каким шагом меняется сумма в долларах и какие действуют ограничения, уточняйте в боте GemPay. На странице «Add funds» в Steam вы не увидите список доступных сумм пополнения через GemPay.",
        },
        {
          t: "h2",
          id: "oyinni-hozir-dlcni-keyin-olsangiz",
          text: "Как изменится расчёт, если купить игру сейчас, а DLC позже?",
        },
        {
          t: "p",
          text: "Допустим, вы хотите сначала поиграть и только потом решить, нужно ли вам дополнение. В кошельке лежит 3,40 $. Предположим, для покупки игры можно добавить 12 $.",
        },
        {
          t: "list",
          items: [
            "После пополнения на балансе будет 3,40 $ + 12 $ = 15,40 $.",
            "На игру вы потратите 14,99 $, в кошельке останется 0,41 $.",
            "Если позже решите купить DLC за 4,49 $, понадобится ещё 4,49 $ − 0,41 $ = 4,08 $.",
          ],
        },
        {
          t: "p",
          text: "Для второй покупки сделайте новый расчёт. Теперь в нём участвуют 0,41 $, которые остались после покупки игры. Первоначальные 3,40 $ вы уже учли.",
        },
        {
          t: "p",
          text: "Сравним этот вариант с покупкой игры и дополнения за один раз. Для примера предположим, что каждый раз кошелёк можно пополнять только на целое число долларов.",
        },
        {
          t: "table",
          head: [
            "План покупки",
            "Первое пополнение",
            "Второе пополнение",
            "Итоговый остаток",
          ],
          rows: [
            [
              "Игра и DLC сразу",
              "17 $",
              "Не потребуется",
              "0,92 $",
            ],
            [
              "Сначала игра, потом DLC",
              "12 $",
              "5 $",
              "0,92 $",
            ],
          ],
        },
        {
          t: "p",
          text: "В обоих случаях вы добавите в кошелёк в общей сложности 17 $. Преимущество раздельных покупок в том, что можно пока пополнить баланс только на игру и отложить решение о покупке DLC.",
        },
        {
          t: "p",
          text: "Если к тому времени дополнение подорожает или подешевеет, изменится и сумма второго пополнения. Поэтому в день покупки ещё раз проверьте цену DLC в Steam.",
        },
        {
          t: "h2",
          id: "kerakli-dollar-uchun-kartada-qancha",
          text: "Сколько сумов должно быть на карте для пополнения Steam?",
        },
        {
          t: "p",
          text: "В GemPay <strong>курс и итоговая сумма в сумах отображаются в боте</strong>. На долларовый кошелёк Steam поступает вся выбранная сумма в USD. Курс фиксируется для конкретного заказа в момент его создания.",
        },
        {
          t: "p",
          text: "Допустим, по вашим расчётам не хватает 16,08 $, а из доступных вариантов в боте вам подходит пополнение на 17 $. Чтобы понять, достаточно ли денег на карте, посмотрите, сколько сумов нужно заплатить именно за 17 $.",
        },
        {
          t: "list",
          ordered: true,
          items: [
            "Откройте <a href=\"https://t.me/Gempayuz_bot?start=g_steam\" target=\"_blank\" rel=\"noopener\">раздел Steam в боте GemPay</a>.",
            "Введите логин Steam (account name). Сверьте его с данными аккаунта символ за символом.",
            "Посмотрите доступные суммы или ограничения на ввод и выберите столько долларов, чтобы хватило на покупку.",
            "Сравните итоговую сумму в сумах с остатком на карте. Заодно посчитайте, сколько долларов останется в кошельке Steam после покупки.",
            "Ещё раз проверьте логин и сумму в долларах, затем оплатите заказ доступным способом. При переводе с карты отправьте ровно столько, сколько указано в боте.",
          ],
        },
        {
          t: "p",
          text: "В GemPay можно оплатить заказ через UzCard, HUMO, Click, Uzum Bank или с баланса бота. Для крупных заказов доступен только перевод с карты.",
        },
        {
          t: "p",
          text: "<strong>Особенно внимательно проверьте логин Steam.</strong> Бот проверяет только формат логина и не показывает игровой ник. Если случайно указать существующий логин другого человека, деньги, зачисленные на его аккаунт, вернуть не получится.",
        },
        {
          t: "p",
          text: "Если путаете имя профиля и логин, посмотрите, <a href=\"/blog/steam-login-qayerda-account-name\">где найти свой Steam account name</a>. Для пополнения кошелька не нужны пароль и код Steam Guard. Отключать Steam Guard тоже не нужно.",
        },
        {
          t: "p",
          text: "<a href=\"/oyinlar/steam\">Пополнить кошелёк Steam в сумах</a>",
        },
        {
          t: "h2",
          id: "hisoblangan-pul-xaridga-yetmasa-nimani",
          text: "Что проверить, если денег всё равно не хватает на покупку?",
        },
        {
          t: "p",
          text: "Сначала выясните, сколько денег поступило в кошелёк. Затем сравните текущие цены игры и DLC с теми, которые вы использовали в расчёте. Так будет проще понять, почему не хватает денег.",
        },
        {
          t: "h3",
          text: "Деньги поступили, но на покупку не хватает",
        },
        {
          t: "p",
          text: "Допустим, у вас было 3,40 $, вы добавили 17 $ и видите в кошельке ожидаемые 20,40 $. Игра по-прежнему стоит 14,99 $, а цена DLC в нашем примере выросла с 4,49 $ до 5,49 $.",
        },
        {
          t: "p",
          text: "Теперь покупка обойдётся в 14,99 $ + 5,49 $ = 20,48 $. При балансе 20,40 $ вам не хватит восьми центов.",
        },
        {
          t: "p",
          text: "Проверьте, что могло измениться с момента расчёта.",
        },
        {
          t: "list",
          items: [
            "Действует ли ещё скидка на игру?",
            "Выбрали ли вы то же дополнение, цену которого записали?",
            "Не добавили ли вы в список покупок ещё одно DLC?",
            "Не потратили ли вы часть денег из кошелька на другую покупку?",
          ],
        },
        {
          t: "p",
          text: "Если решите отложить покупку дополнения, вычтите его стоимость из общей суммы. Если на остальные покупки денег хватает, пополнять кошелёк ещё раз не нужно.",
        },
        {
          t: "h3",
          text: "Баланс кошелька не изменился",
        },
        {
          t: "p",
          text: "Не спешите платить повторно. Откройте раздел «Tarix» («История») в боте GemPay и проверьте статус заказа. Если видите «To‘landi, jarayonda» («Оплачено, в обработке») или «Bajarildi» («Выполнено»), воспользуйтесь <a href=\"/blog/steam-balansi-tushmadi-nima-qilish\">инструкцией на случай, если деньги не поступили на баланс Steam</a>.",
        },
        {
          t: "p",
          text: "Если вопрос остался нерешённым, напишите в <a href=\"https://t.me/StarsPaymeeSupport\" target=\"_blank\" rel=\"noopener\">службу поддержки GemPay</a> и укажите номер заказа.",
        },
        {
          t: "h2",
          id: "xariddan-keyin-hamyonda-qancha-pul",
          text: "Сколько денег останется в кошельке после покупки?",
        },
        {
          t: "p",
          text: "Если вы покупаете игру и дополнение по отдельности, можно заранее рассчитать остаток после каждой покупки. Допустим, после пополнения на 17 $ у вас на балансе стало 20,40 $.",
        },
        {
          t: "table",
          head: [
            "Операция",
            "Остаток в кошельке",
          ],
          rows: [
            [
              "После пополнения",
              "20,40 $",
            ],
            [
              "После покупки игры за 14,99 $",
              "5,41 $",
            ],
            [
              "После покупки DLC за 4,49 $",
              "0,92 $",
            ],
          ],
        },
        {
          t: "p",
          text: "Оставшиеся 0,92 $ можно учесть при следующей покупке на этом же аккаунте. Деньги из кошелька Steam нельзя перевести на другой аккаунт или получить наличными.",
        },
        {
          t: "p",
          text: "В нашем примере для покупки игры и DLC достаточно добавить 16,08 $. Если выбрать 17 $, останется 0,92 $. Сравните свой расчёт с доступными суммами в разделе <a href=\"https://t.me/Gempayuz_bot?start=g_steam\" target=\"_blank\" rel=\"noopener\">пополнения кошелька Steam в сумах</a> и проверьте будущий остаток до оплаты.",
        },
        {
          t: "sources",
          items: [
            {
              label: "Steam Wallet - Add Funds",
              href: "https://store.steampowered.com/steamaccount/addfunds",
            },
            {
              label: "Welcome to Steam",
              href: "https://store.steampowered.com/",
            },
          ],
        },
      ],
      faq: [
        {
          q: "Игра стоит 14,99 $, а у меня на балансе 3,40 $. Сколько нужно добавить?",
          a: "Вам понадобится ещё 11,59 $. Если бот принимает такую сумму, после покупки в кошельке будет ноль. При пополнении на 12 $ останется 0,41 $.",
        },
        {
          q: "Сколько останется, если игра стоит 14,99 $, DLC — 4,49 $, а я добавлю 17 $?",
          a: "Если изначально в кошельке было 3,40 $, после пополнения у вас будет 20,40 $. Игра с дополнением обойдётся в 19,48 $, так что останется 0,92 $.",
        },
        {
          q: "Игра у меня уже есть. Нужно ли учитывать её цену при покупке DLC?",
          a: "Учитывайте только стоимость дополнения, которое хотите купить. Например, при цене DLC в 4,49 $ и балансе 3,40 $ понадобится ещё 1,09 $.",
        },
        {
          q: "Если покупаю несколько DLC, нужно вычитать баланс из цены каждого?",
          a: "Сложите цены всех выбранных дополнений и один раз вычтите из общей стоимости деньги в кошельке. Иначе в расчёте получится, что один и тот же остаток можно потратить несколько раз.",
        },
        {
          q: "После покупки игры осталось 0,41 $. Хватит ли пополнения на 4 $ для DLC за 4,49 $?",
          a: "После пополнения у вас будет 4,41 $ — на восемь центов меньше, чем нужно. Добавить нужно 4,08 $, а если доступны только целые доллары, проверьте, можно ли выбрать 5 $.",
        },
        {
          q: "Какую сумму выбрать, если бот предлагает готовые варианты пополнения?",
          a: "Выберите наименьшую сумму, которая полностью покроет нехватку денег. Если вычесть из неё недостающую сумму, вы узнаете, сколько останется после покупки.",
        },
        {
          q: "Потрачу ли я больше, если пополню Steam отдельно на игру и на DLC?",
          a: "Это зависит от доступных сумм пополнения и цен на момент покупки. В нашем примере после двух пополнений на 12 $ и 5 $ останется столько же, сколько после одного на 17 $ — 0,92 $. Расходы в сумах проверяйте в боте для каждого заказа отдельно.",
        },
      ],
    },
  },
};

export default article;
