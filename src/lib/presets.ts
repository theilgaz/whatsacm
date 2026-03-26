import type { Message } from "../types";

interface Preset {
  key: string;
  messages: Message[];
}

// {{name}} will be replaced with the user's name at runtime
export const PRESETS: Preset[] = [
  {
    key: "İftara iki kişi geleceğim dedi, tek başına geldi",
    messages: [
      { sender: "acm", text: "{{name}} kardeşim bu akşam iftara geliyorum, yanımda bir arkadaş var", delay: 0 },
      { sender: "user", text: "Tamam abi hoş gelirsiniz, kaç kişi hazırlayayım?", delay: 1 },
      { sender: "acm", text: "İki kişi yani. Ben ve bir dostum. Ama dostum çok yiyor onu söyleyeyim, üç kişilik hazırla bence", delay: 2 },
      { sender: "user", text: "Hazırladım hocam 3 kişilik, çorba da var börek de var", delay: 1 },
      { sender: "acm", text: "{{name}} sen müstesna bir insansın. Böyle sofra hazırlayan insan kalmadı bu devirde", delay: 2 },
      { sender: "user", text: "Eyvallah hocam, saat kaçta geliyorsunuz?", delay: 1 },
      { sender: "acm", text: "Tam ezanla kapındayım inşallah", delay: 1 },
      { sender: "acm", text: "Geldim {{name}}, kapıyı aç", delay: 3 },
      { sender: "user", text: "Hocam arkadaşınız nerede?", delay: 1 },
      { sender: "acm", text: "O son dakika iptal etti ama sorun değil. Ben iki kişilik yerim zaten, hakkını veririm sofranın. Ziyan olmaz {{name}}, merak etme", delay: 2 },
    ],
  },
  {
    key: "Gece 3'te arayıp \"kader nedir?\" diye sordu",
    messages: [
      { sender: "acm", text: "{{name}}", delay: 0 },
      { sender: "acm", text: "Uyuyor musun", delay: 1 },
      { sender: "user", text: "Abi saat 3... uyuyordum tabi", delay: 2 },
      { sender: "acm", text: "Sana bir soru soracağım çok önemli", delay: 1 },
      { sender: "acm", text: "Kader diye bir şey var mı sence?", delay: 1 },
      { sender: "user", text: "Hocam bu soruyu gece 3'te mi sormak lazımdı", delay: 2 },
      { sender: "acm", text: "En derin sorular en karanlık saatlerde sorulur {{name}}. Gündüz sorulan soru sığdır", delay: 2 },
      { sender: "user", text: "Tamam da ben yarın 8'de işe gidiyorum", delay: 1 },
      { sender: "acm", text: "İş de kader değil mi zaten? Bak konuya nereden bağlandı gördün mü", delay: 2 },
      { sender: "acm", text: "Neyse {{name}} iyi geceler. Bu soruyu düşün yat. Yarın devam ederiz", delay: 1 },
    ],
  },
  {
    key: "500 lira borç istedi, \"manevi borç\" olarak saydı",
    messages: [
      { sender: "acm", text: "{{name}} bir konuyu konuşmamız lazım", delay: 0 },
      { sender: "user", text: "Buyur abi", delay: 1 },
      { sender: "acm", text: "Şimdi benim bir yatırım fırsatı var. 500 lira lazım acil", delay: 1 },
      { sender: "user", text: "Yatırım ne yatırımı?", delay: 1 },
      { sender: "acm", text: "Detaya girmeyelim {{name}}, sadece bil ki bu paranın bereketi olacak", delay: 2 },
      { sender: "user", text: "Tamam abi atıyorum, ne zaman ödersin?", delay: 1 },
      { sender: "acm", text: "{{name}} bak şimdi. Bu parayı maddi borç olarak düşünme", delay: 2 },
      { sender: "user", text: "Nasıl düşüneyim hocam 500 lira bu", delay: 1 },
      { sender: "acm", text: "Manevi borç olarak say. Ben sana manevi olarak o kadar çok şey verdim ki... Sohbetlerimiz, tavsiyelerim, hayat dersleri. Bunların bir fiyatı yok aslında ama olsa 500 liranın çok üstünde", delay: 3 },
      { sender: "user", text: "Abi sen bana borç parayı manevi borç diye mi saydın", delay: 1 },
      { sender: "acm", text: "Ben saymadım {{name}}, kainat saydı. Ben sadece aracıyım", delay: 2 },
    ],
  },
  {
    key: "Benim kitabımı okuyup yazmış gibi anlattı",
    messages: [
      { sender: "acm", text: "{{name}} dün bir kitap bitirdim müthiş bir kitap", delay: 0 },
      { sender: "user", text: "Hangi kitap hocam?", delay: 1 },
      { sender: "acm", text: "Adını hatırlamıyorum ama içeriği muhteşemdi. İnsanın kendini bulma yolculuğu anlatılıyor", delay: 2 },
      { sender: "user", text: "Hocam o benim sana geçen ay önerdiğim kitap olmasın?", delay: 1 },
      { sender: "acm", text: "Olabilir {{name}}, hatırlamıyorum. Ama kitaptaki ana fikir şuydu...", delay: 2 },
      { sender: "acm", text: "İnsan ancak kaybolduğunda kendini bulabilir. Bunu zaten ben yıllardır söylüyorum", delay: 1 },
      { sender: "user", text: "Abi o kitabı ben önerdim sana, şimdi bana anlatıyorsun", delay: 1 },
      { sender: "acm", text: "Ama {{name}} önemli olan kimin önerdiği değil, kimin anladığı. Ben o kitabı senden farklı bir boyutta okudum", delay: 2 },
      { sender: "user", text: "Hangi boyut hocam aynı kitap", delay: 1 },
      { sender: "acm", text: "Senin boyutun düz okuma. Benim boyutum tefekkür. Arada dağlar var {{name}}", delay: 2 },
    ],
  },
  {
    key: "Kedisi için isim önerisi istedi, reddetti hepsini",
    messages: [
      { sender: "acm", text: "{{name}} acil yardımın lazım", delay: 0 },
      { sender: "user", text: "Ne oldu abi?", delay: 1 },
      { sender: "acm", text: "Kedi sahiplendim. İsim lazım ama öyle sıradan bir isim olmasın", delay: 1 },
      { sender: "user", text: "Pamuk?", delay: 1 },
      { sender: "acm", text: "{{name}} ciddiye al lütfen. Pamuk ne, bakkal kedisi mi bu", delay: 2 },
      { sender: "user", text: "Tamam, Sultan?", delay: 1 },
      { sender: "acm", text: "Klişe", delay: 1 },
      { sender: "user", text: "Zeytin? Boncuk? Tekir? Şero?", delay: 1 },
      { sender: "acm", text: "{{name}} sen kedi ismi önermiyorsun, mahalle bakkalındaki kedileri sayıyorsun. Bu kedi farklı. Gözlerinde bir derinlik var, felsefi bir bakışı var", delay: 3 },
      { sender: "user", text: "Ne koydun peki sonunda", delay: 1 },
      { sender: "acm", text: "ACM Junior", delay: 1 },
    ],
  },
  {
    key: "Düğününe konuşmacı olarak çağırdı, konuşmadı",
    messages: [
      { sender: "acm", text: "{{name}} düğününde bir konuşma yapmamı ister misin?", delay: 0 },
      { sender: "user", text: "Off çok iyi olur abi, onur duyarız!", delay: 1 },
      { sender: "acm", text: "Hazırlanayım o zaman. 15 dakikalık bir şey düşünüyorum. Evlilik, sadakat, hayatın anlamı falan", delay: 2 },
      { sender: "user", text: "Harika hocam, sahneyi ayarlatıyorum sana", delay: 1 },
      { sender: "acm", text: "Mikrofon kalitesine dikkat et {{name}}. Benim sesim iyi çıkmalı, ses tonu önemli", delay: 2 },
      { sender: "user", text: "Tamam abi her şey hazır, sıra sende", delay: 1 },
      { sender: "acm", text: "{{name}} ben o anın enerjisini hissettim ve karar verdim ki...", delay: 2 },
      { sender: "acm", text: "Susmak bazen en güçlü konuşmadır", delay: 1 },
      { sender: "user", text: "Abi 400 kişi seni bekliyor sahneye çık", delay: 1 },
      { sender: "acm", text: "Suskunluğum konuşmamdan daha etkili oldu inan bana. İnsanlar yıllarca \"ACM neden konuşmadı\" diye konuşacak. Bu da bir konuşma aslında {{name}}", delay: 3 },
    ],
  },
];

export function getPreset(key: string, userName: string): Message[] | null {
  const preset = PRESETS.find((p) => p.key === key);
  if (!preset) return null;

  return preset.messages.map((m) => ({
    ...m,
    text: m.text.replace(/\{\{name\}\}/g, userName || "Sen"),
  }));
}
