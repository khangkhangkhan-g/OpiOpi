<div align="center">

<img src="docs/banner.svg" alt="OpiOpi, learn Finnish from A1 to B2" width="100%">

<br>

![Android 8.0+](https://img.shields.io/badge/Android-8.0%2B-3DDC84?style=for-the-badge&logo=android&logoColor=white)
![Finnish A1 to B2](https://img.shields.io/badge/Finnish-A1%20to%20B2-0b47c2?style=for-the-badge)
![English and Vietnamese](https://img.shields.io/badge/App%20in-English%20%7C%20Ti%E1%BA%BFng%20Vi%E1%BB%87t-9a6bff?style=for-the-badge)
![Works offline](https://img.shields.io/badge/Works-offline-14894b?style=for-the-badge)
![No account](https://img.shields.io/badge/Account-not%20needed-ff8a3d?style=for-the-badge)

[![Build APK](https://github.com/khangkhangkhan-g/kuuntele-android/actions/workflows/build-apk.yml/badge.svg)](https://github.com/khangkhangkhan-g/kuuntele-android/actions/workflows/build-apk.yml)

### A Finnish course for people living in Finland

The whole app works in English or Vietnamese.<br>
It needs no account and no internet connection, and it has no ads.

<br>

<img src="docs/showcase.jpg" alt="OpiOpi screens: the path, a teaching card, a wrong answer explained, flashcards and progress" width="100%">

<br><br>

<a href="https://github.com/khangkhangkhan-g/kuuntele-android/actions/workflows/build-apk.yml"><img src="https://img.shields.io/badge/Download%20the%20APK-0b47c2?style=for-the-badge&logo=android&logoColor=white" alt="Download the APK" height="40"></a>

</div>

<br>

## What's inside

<img src="docs/stats.svg" alt="60 grammar lessons, 832 words, 500 practice sentences, 13 stories, 75 phrases, 30 minute YKI mock exam" width="100%">

<table>
<tr>
<td width="50%" valign="top">

### Lessons
60 grammar lessons and 60 word topics in 13 chapters, from A1 to B2. Each chapter ends with a checkpoint. A placement test lets you skip chapters you already know.

</td>
<td width="50%" valign="top">

### Colour-coded grammar
Back vowels (a, o, u) are blue and front vowels (ä, ö, y) are orange, so vowel harmony is easy to spot. Endings are shown as stem + ending, and each Finnish word has its meaning printed under it.

</td>
</tr>
<tr>
<td valign="top">

### Explained mistakes
A wrong answer shows the rule that applies and the answer you gave. Missed items are saved in a mistake list that you can practise again.

</td>
<td valign="top">

### Spaced review
Each word has its own review interval. As you get it right, the question gets harder: pick it, fill in missing letters, type it, hear it, then use it in a sentence.

</td>
</tr>
<tr>
<td valign="top">

### Flashcards
Choose the topics to study and whether to see the Finnish or the meaning first. Swipe right if you know the word and left to see it again later.

</td>
<td valign="top">

### Listening and speaking
13 stories set in Kokkola to listen to and read, 6 dialogues you answer out loud, dictation, and a hands-free listening mode.

</td>
</tr>
<tr>
<td valign="top">

### Everyday phrases
75 phrases for the doctor, Kela, the bank, the shop, the bus and housing, and small tasks to try them in real life.

</td>
<td valign="top">

### YKI practice
Practise each part of the YKI test on its own, or take a 30-minute mock exam that scores each part.

</td>
</tr>
</table>

<br>

## The path

<img src="docs/levels.svg" alt="A1: 23 grammar lessons and 26 word topics. A2: 18 and 22. B1: 11 and 6. B2: 8 and 6." width="100%">

A lesson starts with a picture card that shows the pattern in an example sentence. Then you answer questions by picking, building or typing the word. If you get one wrong, the app shows the rule next to your answer, and the item comes back later in review.

<br>

## Install

1. Open **[Actions → Build APK](https://github.com/khangkhangkhan-g/kuuntele-android/actions/workflows/build-apk.yml)** and pick the latest green run.
2. Under *Artifacts*, download **Kuuntele-apk** and unzip it.
3. Open `app-debug.apk` on your phone and allow installs from that source.

> [!TIP]
> OpiOpi uses your phone's Finnish text-to-speech voice. If the voice is not installed, the app shows a button that opens the download.

<br>

## Privacy

> [!NOTE]
> Your progress is stored only on your phone. The app has no account, no server and no tracking, and it loads nothing from the internet. To move to a new phone, save a backup in **Settings → Data** and restore it there.

| Permission | Why |
|---|---|
| Microphone | speaking practice, only after you tap the mic |
| Notifications, start at boot | the daily reminder |
| Vibrate | a short vibration when a swipe completes |

<br>

## Build it yourself

<details>
<summary><b>Build the APK</b></summary>

<br>

Every push builds a debug APK with GitHub Actions (`.github/workflows/build-apk.yml`, JDK 17, Gradle 8.9).

Locally, open the folder in Android Studio, or run:

```bash
gradle assembleDebug
```

The APK is saved to `app/build/outputs/apk/debug/`.

You can also run the web app in a browser by opening `app/src/main/assets/index.html`.

</details>

<details>
<summary><b>Project layout</b></summary>

<br>

```
app/src/main/assets/            the web app: index.html, js/, fonts/
app/src/main/java/fi/kuuntele/app/
  MainActivity.java             WebView + bridges for voice, speech, reminders, backup, email
  ReminderReceiver.java         the daily reminder
.github/workflows/build-apk.yml
HANDOFF.md                      developer notes, file by file
```

| File | Holds |
|---|---|
| `grammar.js` `grammar2.js` | grammar lessons |
| `vocab.js` `vocab2.js` | word topics |
| `vex.js` | example sentences |
| `learn.js` | lessons and the quiz |
| `review.js` `fc.js` | spaced review and flashcards |
| `lobby.js` `study.js` | the path, chapters and checkpoints |
| `align.js` | dictionary and word-by-word meanings |
| `motion.js` | transitions and gestures |

</details>

<div align="center">

<br>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Java](https://img.shields.io/badge/Java-ED8B00?style=flat-square&logo=openjdk&logoColor=white)
![Zero dependencies](https://img.shields.io/badge/dependencies-zero-14894b?style=flat-square)

<sub>Plain HTML, CSS and JavaScript with no libraries. All lessons, sentences and explanations are written in advance and ship with the app.</sub>

</div>
