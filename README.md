<div align="center">

# WhatsACM

**Altay Cem Meriç ile hayali WhatsApp yazışması üretici.**

Senaryo seç · ismini gir · yazışmayı üret · screenshot al · paylaş

[whatsacm.ilg.az](https://whatsacm.ilg.az)

</div>

## Ne Bu?

WhatsACM, Altay Cem Meriç ile hiç yaşanmamış ama yaşanmış gibi duran WhatsApp yazışmaları üreten bir web uygulamasıdır. Tamamen statiktir, API çağrısı yapmaz, token yakmaz.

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

## Teknolojiler

| | |
|---|---|
| **Framework** | React 19 + TypeScript |
| **Build** | Vite |
| **Styling** | Tailwind CSS v4 |
| **Screenshot** | html-to-image |

## Katkıda Bulunma

PR'lar açıktır. Yeni senaryo eklemek için `src/lib/presets.ts` dosyasına bak. ACM mesajlarında `{{name}}` kullanarak kullanıcı adını göm.

## Lisans

[MIT](LICENSE)
