# Kahraman Takım Kurucu

Mobil Uygulama Geliştirme I (DOT311) final projesi. Karakterleri inceleyip 3 kişilik bir takım kurabildiğin React Native (Expo) uygulaması.

- **Ad Soyad:** İslam Kotan
- **Öğrenci No:** 24100011022
- **Figma:** https://www.figma.com/design/uJXkBr79QNyKYJbg1a3ADO/

## Kişisel kural

Öğrenci numaramın son hanesi **2** olduğu için:

- Takım kapasitesi: **3**
- Ağırlıklı stat: **defense**

Takım Puanı = takımın dört stat toplamı + defense toplamı

Örnek: Aelthos + Lyra + Ignis = 710 + 145 = **855**

Kural `src/utils/teamRules.js` dosyasında durur.

## Özellikler

- Veri uygulama açılınca bir kez `fetch` ile çekilir; yükleniyor ve hata durumu gösterilir.
- Karakter listesinde arama ve rol filtresi birlikte çalışır.
- Detay ekranına `params` ile sadece `id` gönderilir.
- Takım Context API ile paylaşılır, AsyncStorage ile telefona kaydedilir.
- Takımım ekranında takım puanı görünür ve karakterler çıkarılabilir.

## Çalıştırma

```bash
npm install
npx expo start
```

Çıkan QR kod telefonda Expo Go ile okutulur.

## Klasörler

```
src/
  components/   Buton, karakter kartı, stat barı gibi parçalar
  context/      Karakter verisi ve takım verisi
  navigation/   Stack ve Tab navigasyon
  screens/      Karşılama, Liste, Detay, Takımım
  theme/        Renkler
  utils/        Takım kuralları ve puan hesabı
```

## Yapay zekâ kullanımı

Bu projede Claude Code'dan (Anthropic) yararlandım:

- **Kod:** Ekranlar, bileşenler, navigasyon, Context ve AsyncStorage kodları Claude Code ile yazıldı.
- **Tasarım:** Figma'da Karşılama ekranını yapay zekânın verdiği ölçülerle kendim çizdim. Liste, Detay ve Takımım ekranlarını yapay zekâ SVG olarak üretti, ben Figma'ya aktardım.
- **Test ve README:** Tarayıcıdaki otomatik denemeler ve bu dosyanın taslağı yapay zekâ ile hazırlandı.
