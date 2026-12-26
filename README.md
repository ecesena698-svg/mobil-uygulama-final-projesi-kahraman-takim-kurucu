# Kahraman Takım Kurucu

DOT311 Mobil Uygulama Geliştirme I — Final Projesi

Oyuncunun karakterleri inceleyip kendi takımını kurabildiği bir Expo / React Native uygulaması.

## Öğrenci Bilgileri

- **Ad Soyad:** Ece Sena Çetin
- **Öğrenci Numarası:** _(buraya numaranı yaz)_

## Kişisel Kural

Öğrenci numaramın son hanesi **1** olduğu için:

| Kural | Değer |
|---|---|
| Takım kapasitesi | **3** |
| Ağırlıklı stat | **power** |
| Takım Puanı | 4 stat toplamı (power + defense + magic + speed) + power toplamı |

Örnek: Aelthos + Lyra + Ignis → 710 + 235 = **945**

Kurallar tek yerde tutulur: `src/constants/teamRules.ts`

## Figma

https://www.figma.com/design/m30wIyuDg4f9O6tLsK4bsA/Untitled?node-id=0-1&t=L4wgrMpuEy430pY9-1

## Özellikler

- **Karşılama:** Başlık, kalkan rozeti ve "BAŞLA" butonu.
- **Ana Sayfa (Takım Kurma):** Takım kuralları ve "Takımını Kur" butonu.
- **Kahramanlar:** Veri GitHub'dan `useEffect` + `fetch` ile bir kez çekilir; yükleniyor / hata / tekrar dene durumları var. `FlatList` ile listelenir; arama (`TextInput`) ve rol filtresi (`Pressable`) birlikte çalışır. Takımdaki kahramanlarda "Takımda" işareti görünür.
- **Kahraman Detayı:** Yalnızca `id` parametresiyle açılır, karakter önceden çekilen veriden bulunur. Statlar renkli barlarla gösterilir, power vurgulanır. Takım doluyken "Takıma Ekle" butonu pasiftir.
- **Takımım:** Takımdaki kahramanlar, "Çıkar" butonları, takım puanı ve boş takım mesajı.
- **Takım verisi:** Context API ile tutulur, AsyncStorage ile kaydedilir (uygulama kapanınca kaybolmaz). Aynı kahraman iki kez eklenemez.

## Klasör Yapısı

```
src/
├── app/                    → Ekranlar (Expo Router)
│   ├── _layout.tsx         → Stack + Provider'lar
│   ├── index.tsx           → Karşılama
│   ├── character/[id].tsx  → Kahraman Detayı
│   └── (tabs)/             → Ana Sayfa, Kahramanlar, Takımım sekmeleri
├── components/             → ActionButton, CharacterCard, StatBar, ScreenHeader, app-tabs
├── constants/              → Colors, teamRules, characterImages
├── context/                → CharactersContext, TeamContext
├── hooks/                  → use-characters
├── services/               → characterApi
└── types/                  → character
```

## Çalıştırma

```bash
npm install
npx expo start
```

Expo Go ile QR kodu okutarak açılabilir.

## Yapay Zekâ Kullanımı

Projede Claude Code (Anthropic) yapay zekâ asistanından adım adım yararlandım. Her adımı ben tanımladım, çıkan kodu okuyup Expo Go'da test ettim ve commit'ledim.

Yapay zekâdan yararlanılan kısımlar:

- Tiplerin, takım kurallarının (`teamRules.ts`) ve renk sabitlerinin ilk hâli.
- `ActionButton`, `CharacterCard`, `StatBar` ve `ScreenHeader` bileşenleri.
- Veri çekme servisi ve `use-characters` hook'u (yükleniyor / hata / tekrar dene).
- `TeamContext` (AsyncStorage kaydı, kapasite ve tekrar kontrolü, takım puanı) ve `CharactersContext`.
- Ekranlar ve navigasyon yapısı (Stack + Tab), arama ve rol filtresi.
- Figma tasarımının ekranlara uygulanması ve kullanılmayan şablon dosyalarının temizlenmesi.
- Bu README'nin taslağı.
