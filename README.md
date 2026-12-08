## 🇬🇧 English
![logo](https://raw.githubusercontent.com/UlasKuzgunDev/SpeedTypingPractice/HEAD/logo.png)

### Speed typing practice in the browser

> [!NOTE]
> A small typing practice site. You type the words on the screen, and at the end you get your net WPM, raw WPM, accuracy and a rank from snail to falcon. Everything runs in the browser. There is no server, and your results are not sent anywhere.

> Version: 1.0

**Live:** https://ulaskuzgundev.github.io/SpeedTypingPractice/

## Why

This is my first vibecoding project. I made it for my girlfriend, so she could get used to a computer and a keyboard, and I picked the colors for her. It was made with Claude, without any skills, from three prompts: one for the first version of the site, one to add the Turkish / English switch, and one to make it look less AI-generated. After that I had the file and variable names changed to English for GitHub.

## Features

- Two modes: timed (15, 30, 60 or 120 seconds) or word count (10, 25, 50 or 100 words).
- Net WPM, raw WPM, accuracy, correct / wrong words and time after each test.
- A rank based on net WPM, from 🐌 Snail to 🦅 Falcon. The scale is shown under the test.
- A history table with a summary: best result, last 10 average, average accuracy, total practice time.
- Turkish and English interface. The word list changes with the language.
- Statistics are saved to a JSON file on your computer in Chrome, Edge, Brave and Opera. Other browsers keep them in browser storage, and you can export or import them as JSON.

## Usage

Open the live link above. Nothing to install.

To run it locally:

```bash
git clone https://github.com/UlasKuzgunDev/SpeedTypingPractice
```

Then open `index.html` in your browser. There is no build step.

## Project Structure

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

- `index.html`: The page itself.
- `css/style.css`: All styles.
- `js/app.js`: The test, results, statistics table and tabs.
- `js/i18n.js`: Turkish and English texts.
- `js/words.js`: Turkish and English word lists.
- `js/ranks.js`: The rank scale and the percentile calculation.
- `js/storage.js`: Saving to localStorage and to the JSON file.

## License

MIT

* * *

## 🇹🇷 Türkçe
![logo](logo.png)

### Tarayıcıda hızlı yazma pratiği

> [!NOTE]
> Küçük bir hızlı yazma pratiği sitesi. Ekrandaki kelimeleri yazıyorsun, sonunda net WPM, ham WPM, doğruluk ve salyangozdan şahine kadar bir derece görüyorsun. Her şey tarayıcıda çalışıyor. Sunucu yok, sonuçların hiçbir yere gönderilmiyor.

**Site:** https://ulaskuzgundev.github.io/SpeedTypingPractice/

## Neden

İlk vibecoding projem. Kız arkadaşım bilgisayara ve klavyeye alışsın diye yaptım, renkleri de ona göre seçtim. Claude ile, hiçbir skill kullanmadan, üç promptla yapıldı: sitenin ilk halini veren prompt, Türkçe / İngilizce geçişini ekleyen prompt ve yapay zeka hissinden uzaklaştıran prompt. Sonrasında GitHub için dosya ve değişken isimlerini İngilizceye çevirttim.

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
