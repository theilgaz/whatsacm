<div align="center">

# WhatsACM

**Altay Cem Meriç ile hayali WhatsApp yazışması üretici.**

Senaryo seç · ismini gir · yazışmayı üret · screenshot al · paylaş

[whatsacm.ilg.az](https://whatsacm.ilg.az)

</div>

## Ne Bu?

Herkesin bir ACM anısı var. Olmayanın da olması lazım. Adalet bu.

WhatsACM, Altay Cem Meriç ile hiç yaşanmamış ama yaşanmış gibi duran WhatsApp yazışmaları üretir. İftara iki kişi gelecekti tek başına geldi, gece üçte aradı kader nedir diye sordu, 500 lira istedi manevi borç saydı. Klasikler.

API çağrısı yok, token yakılmıyor, sunucu yok. Tamamen statik. Senin tarayıcın, senin anın. `npm run dev` de, üret, screenshot al, twitter'a at.

Kimse zarar görmedi bu süreçte. ACM görürse güler. Gülmezse de biz güleriz, yeter.

## Özellikler

- **6 hazır senaryo** · iftardan kedi ismine, borç parasından gece 3 felsefesine
- **Gerçekçi telefon mockup** · WhatsApp arayüzü, typing indicator, mesaj animasyonları
- **Screenshot** · PNG olarak indir, panoya kopyala veya doğrudan paylaş
- **Kişiselleştirme** · İsmini gir, ACM sana isminle hitap etsin

## Kurulum

```bash
git clone https://github.com/theilgaz/whatsacm.git
cd whatsacm
npm install
npm run dev
```

Hepsi bu. Framework seçimi, config dosyası, environment variable derdi yok. `npm install` çalışıyorsa hayat güzel demektir.

## Teknolojiler

| | |
|---|---|
| **Framework** | React 19 + TypeScript |
| **Build** | Vite |
| **Styling** | Tailwind CSS v4 |
| **Screenshot** | html-to-image |

## Senaryo Ekle

Herkesin bir ACM hikayesi var. Seninkini de ekle.

`src/lib/presets.ts` dosyasını aç. Format basit. `sender` ya `"acm"` ya `"user"`. ACM mesajlarında `{{name}}` yaz, kullanıcının adı oraya gelir. ACM gibi konuş, ağdalı ol, kendinden çok emin ol, arada felsefi bir şey bırak ortaya, sonra dön normal hayata.

PR at. Senaryonun komikse alırız. Komik değilse de alırız belki, standartlarımız o kadar yüksek değil.

## Lisans

[MIT](LICENSE)
