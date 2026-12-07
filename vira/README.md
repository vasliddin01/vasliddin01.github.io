# VIRA — do'kon boshqaruv tizimi

**Kiyim do'konlari uchun savdo, ombor, qarz va hisobotlarni bitta joyda boshqaradigan veb-dastur.**
Kompyuter va telefonda ishlaydi, alohida dastur o'rnatish shart emas.

[![Bosh sahifa](img/dashboard-d.jpg)](img/dashboard-d.jpg)

## Nimalar qila oladi

| | |
|---|---|
| 🧾 **Tez sotuv (POS)** | Shtrix-kod yoki nom bilan qidirish, naqd/karta/o'tkazma, qarzga sotish, qisman to'lov, chek PDF |
| 📦 **Ombor va pochka hisobi** | Pochkada necha dona, pochka soni va jami dona: kirimda, omborda va sotuvda |
| 🚚 **Yuk hisoboti** | Har yuk: kimdan, qanchaga, kim kiritdi, qanchasi sotildi, qoplash uchun yana qancha kerak |
| 💳 **Qarzlar** | Mijozlar qarzi, muddati o'tganlar, yetkazib beruvchiga qarz |
| 💰 **Tannarx va foyda** | Turli narxda kelgan tovar uchun o'rtacha tannarx, eski kirimlar o'z narxida qoladi |
| 🕓 **Narxsiz kirim** | Yuk narxsiz qabul qilinadi, direktor keyin narx kiritadi, hisob qayta tuzatiladi |
| ↩️ **Qaytarish va tuzatish** | Xato kirimni tuzatish/bekor qilish, mijoz qaytargan tovarni hisobdan chiqarish |
| 📊 **Hisobotlar** | Oylik, yillik va 5 yillik alohida; yillik arxiv; PDF va Word ga yuklash |
| 📱 **Telefonga mos** | Brauzerda ochiladi, qora va oq fon |
| 🌐 **Uch tilda** | O'zbek, rus, ingliz |

## Ekranlar

| Sotuv | Oylik hisobot |
|---|---|
| ![Sotuv](img/pos-d.jpg) | ![Oylik hisobot](img/earnings-d.jpg) |
| **Yillik hisobot** | **5 yillik hisobot** |
| ![Yillik](img/earnings-year-d.jpg) | ![5 yillik](img/earnings-five-d.jpg) |
| **Yuk hisoboti** | **Ombor** |
| ![Yuk hisoboti](img/cargo-d.jpg) | ![Ombor](img/inventory-d.jpg) |

### Telefonda

<p>
<img src="img/dashboard-m.jpg" width="220" alt="Telefonda bosh sahifa">
<img src="img/pos-m.jpg" width="220" alt="Telefonda sotuv">
<img src="img/earnings-m.jpg" width="220" alt="Telefonda hisobot">
</p>

## Kim nimani ko'radi

- **Direktor**: hamma bo'lim, xodimlar, narxlar, sozlamalar, zaxira.
- **Zamdirektor**: hamma sotuvchi ishini ko'radi, sotuvchi hisobini ochadi, sozlamalarsiz.
- **Sotuvchi**: sotuv va yuk qabul qilish; tannarxni, kunlik jami va hisobotni ko'rmaydi.

## Xavfsizlik

- Ko'p marta xato parol yoki shubhali urinishda manzil avtomatik vaqtincha bloklanadi, bloklar jurnali bor.
- HTTPS, parollar shifrlangan holda saqlanadi, so'rovlar soni cheklanadi.
- Server har kuni zaxira nusxa oladi, direktor bitta tugma bilan nusxani yuklab oladi.
- Ikki marta bosilgan to'lov ikki marta yozilmaydi.

## Texnologiyalar

Python · Django · Django REST Framework · SQLite · HTML/CSS/JavaScript · Nginx · Gunicorn · Ubuntu · Let's Encrypt

70 dan ortiq avtomatik test, bitta buyruq bilan serverga o'rnatish.

---
Muallif: **Karimov Vasliddin**, Inha University in Tashkent. Aloqa: [Telegram @karimovo1](https://t.me/karimovo1).
Suratlardagi hamma ma'lumot namunaviy, haqiqiy do'kon ma'lumoti emas.
