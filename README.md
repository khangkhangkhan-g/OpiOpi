<div align="center">

<img src="docs/banner.svg" width="100%" alt="OpiOpi: learn Finnish from A1 to B2, in English or Vietnamese, offline and without an account">

<a href="https://github.com/khangkhangkhan-g/OpiOpi/actions/workflows/build-apk.yml"><img src="docs/download.svg" width="260" alt="Download the APK, Android 8.0 or newer"></a>

<img src="docs/showcase.svg" width="100%" alt="App screens: the lesson path, a teaching card, a wrong answer with its rule, flashcards and progress">

<img src="docs/inside.svg" width="100%" alt="60 grammar lessons, 832 words with examples, 13 stories, 75 everyday phrases, spaced review, flashcards, explained mistakes and a YKI mock exam">

<img src="docs/path.svg" width="100%" alt="A1 Basics, A2 Building sentences, B1 Going further, B2 Fluent">

</div>

## Install

1. Open the latest **Build APK** run in [Actions](https://github.com/khangkhangkhan-g/OpiOpi/actions/workflows/build-apk.yml) and download **OpiOpi-apk**.
2. Unzip it and open `OpiOpi.apk` on your phone. New versions install over the old one and keep your progress.

Progress stays on your phone. To move to a new phone, use **Settings → Data → Backup**.

<details>
<summary><b>Build from source</b></summary>

<br>

```bash
gradle assembleDebug   # JDK 17, Gradle 8.9
```

Every push also builds the APK in GitHub Actions. The web app in `app/src/main/assets` runs in any browser.

</details>

<details>
<summary><b>Project layout</b></summary>

<br>

```
app/src/main/assets/     web app: index.html, js/, fonts/
app/src/main/java/...    Android shell: WebView, voice, mic, reminders, backup
HANDOFF.md               notes for developers
```

</details>
