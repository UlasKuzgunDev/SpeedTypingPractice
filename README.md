![logo](logo.png)

English | [Türkçe](README.tr.md)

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
