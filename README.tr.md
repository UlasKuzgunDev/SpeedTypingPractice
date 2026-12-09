![logo](logo.png)

[English](README.md) | Türkçe

### Tarayıcıda hızlı yazma pratiği

> [!NOTE]
> Küçük bir hızlı yazma pratiği sitesi. Ekrandaki kelimeleri yazıyorsun, sonunda net WPM, ham WPM, doğruluk ve salyangozdan şahine kadar bir derece görüyorsun. Her şey tarayıcıda çalışıyor. Sunucu yok, sonuçların hiçbir yere gönderilmiyor.

**Site:** https://ulaskuzgundev.github.io/SpeedTypingPractice/

## Neden

İlk vibe coding projem. Kız arkadaşım bilgisayara ve klavyeye alışsın diye yaptım, renkleri de ona göre seçtim. Claude ile, hiçbir skill kullanmadan, üç promptla yapıldı: sitenin ilk halini veren prompt, Türkçe / İngilizce geçişini ekleyen prompt ve yapay zeka hissinden uzaklaştıran prompt. Sonrasında GitHub için dosya ve değişken isimlerini İngilizceye çevirttim.

## Özellikler

- İki mod: süreli (15, 30, 60 veya 120 saniye) ya da kelime sayısı (10, 25, 50 veya 100 kelime).
- Her testten sonra net WPM, ham WPM, doğruluk, doğru / yanlış kelime ve süre.
- Net WPM'e göre 🐌 Salyangoz'dan 🦅 Şahin'e kadar bir derece. Ölçek testin altında görülebiliyor.
- Özetli bir geçmiş tablosu: en iyi sonuç, son 10 ortalaması, ortalama doğruluk, toplam pratik süresi.
- Türkçe ve İngilizce arayüz. Kelime listesi de dile göre değişiyor.
- Chrome, Edge, Brave ve Opera'da istatistikler bilgisayarındaki bir JSON dosyasına kaydediliyor. Diğer tarayıcılarda tarayıcı hafızasında tutuluyor, JSON olarak indirip geri yükleyebiliyorsun.

## Kullanım

Yukarıdaki bağlantıyı aç, kurulacak bir şey yok.

Bilgisayarında çalıştırmak için:

```bash
git clone https://github.com/UlasKuzgunDev/SpeedTypingPractice
```

Sonra `index.html` dosyasını tarayıcıda aç. Derleme adımı yok.

## Dosya Yapısı

```
SpeedTypingPractice
├── css
│   └── style.css
├── js
│   ├── app.js
│   ├── i18n.js
│   ├── ranks.js
│   ├── storage.js
│   └── words.js
└── index.html
```

- `index.html`: Sayfanın kendisi.
- `css/style.css`: Bütün stiller.
- `js/app.js`: Test, sonuç ekranı, istatistik tablosu ve sekmeler.
- `js/i18n.js`: Türkçe ve İngilizce metinler.
- `js/words.js`: Türkçe ve İngilizce kelime listeleri.
- `js/ranks.js`: Derece ölçeği ve yüzdelik dilim hesabı.
- `js/storage.js`: localStorage'a ve JSON dosyasına kaydetme.

## Lisans

MIT
