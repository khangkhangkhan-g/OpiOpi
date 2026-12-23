# OpiOpi (formerly Kuuntele): handover brief for an AI coding assistant

Paste this whole file into GitHub Copilot or Gemini, together with the project folder, before asking for anything.

## What the app is

OpiOpi is a compact Finnish learning app. Home is a lobby (js/lobby.js): one path (PATH) through grammar, vocabulary and stories by level, a Continue button and one Practice button (review, sentence writing in js/write.js, verb forms trainer built from CV principal parts, numbers). Earlier notes: a Today card (warm-up of due and generated questions, then the next unit), a Practice card (due items plus questions generated for the learner's weakest skill), an EN VI language toggle, and three chapters: Numbers, Grammar (50 units, A1 to B1, G in js/grammar.js) and Vocabulary (34 units, about 470 words, V in js/vocab.js) and Listen and read (10 story episodes about Minh in Kokkola, READ in js/readdata.js: listen, read with tap-to-gloss, questions, find the form, dictation, say it, write). Units are taught in beats (js/beats.js): a teach card for one rule, then checks on it, then a mixed round; a miss comes back later in the beat and a second miss re-shows the teach card. js/morph.js colours vowels (a o u blue, ä ö y orange), shows KPT changes, diagnoses wrong answers into skills (harm, kpt, case, pers, neg) stored in S.err, and generates place and type 1 verb questions with tap-to-build stem and ending tiles. Android back calls window.__back().

Numbers chapter:

Kuuntele ("listen" in Finnish) is a listening drill for learners of Finnish. The phone reads a random number, clock time or price aloud in Finnish, the learner types the digits they heard, and the app shows the correct answer with the Finnish words (for example 253 and "kaksisataaviisikymmentäkolme").

- Owner: a Vietnamese student living in Finland, learning Finnish. Interface language: English.
- Platform: Android phone, installed as an APK (sideloaded, not from the Play Store).
- Modes: Numbers (range up to 20, 100, 1 000 or 10 000), Pairs, Times (24-hour, read as "kello on neljätoista kolmekymmentä"), Prices ("kolme euroa viisikymmentä senttiä").
- Lessons: each mode opens with a short lesson the first time (number building with toista, kymmentä, sataa, tuhatta; 24-hour and everyday clock; euro and partitive). Every example is a button that speaks it. The Rules button reopens it.
- Topics (chosen from a sheet that also shows accuracy and the weakest category per topic): Numbers, Times, Prices, Pairs, Phone, Years, Dates. Each has its own lesson.
- Speak direction: the number is shown and the learner says it. In the app, window.AndroidSTT (Android SpeechRecognizer, fi-FI, RECORD_AUDIO permission) returns results to window.__sttResult(list); errors go to window.__sttError(code). On the web the learner checks themselves after Hear answer.
- Pairs mode: tap which of two or three sound-alike numbers you heard (13 or 30, 200 or 2 000).
- Review: every miss is stored with a key that rebuilds the same question, and comes back after 1 minute, 10 minutes, 1 day and 3 days (localStorage, key kuuntele-v1, field rev).
- Listening options: Speed cycles 0,7×, 1× and 1,25×; Everyday speech (Numbers and Pairs) uses spoken forms such as yks, kaks, kakskyt, and shows the written form under the answer.
- Layout: the main screen has only four controls: the topic bar (opens the Practice sheet), the play or microphone button, the answer box and one action button that reads Show answer, Check, Hear answer or Next. Listen or Speak, topic, range, voice (Slow, Normal, Real life = fast plus everyday forms) and lessons live in the Practice sheet. All instructions sit in one compact (i) card. Keep text short.
- Features: big play button, replay by tapping again, Slower 0.7× toggle, Show answer, score shown as "correct", "streak" and "best", a three-step first-run tutorial reopened with the ? button. Settings and best streak are kept in localStorage.

## How it is built

The app is a web page, `app/src/main/assets/index.html`, with plain scripts in `assets/js/` loaded in order: grammar, vocab, beats, i18n, numbers, morph, visuals, learn, readdata, reading, lobby, gen2, write, main (no build step, no framework; they share globals). A minimal native Android wrapper shows it:

- `MainActivity.java` opens the page in a WebView from `file:///android_asset/index.html`, with JavaScript and DOM storage on.
- Android WebView does not support the Web Speech API (`speechSynthesis`). So the wrapper exposes Android's own `TextToSpeech` engine to the page as `window.AndroidTTS`, set to Finnish (`fi-FI`).
  - Page calls: `AndroidTTS.speak(text, rate)`, `AndroidTTS.stop()`, `AndroidTTS.isReady()`, `AndroidTTS.hasFinnish()`.
  - Wrapper calls back into the page: `window.__ttsReady(hasFinnish)`, `window.__ttsStart()`, `window.__ttsEnd()`.
  - In a normal browser the page falls back to `speechSynthesis`, so the same file also works as a web page.
- The manifest includes a `<queries>` entry for `android.intent.action.TTS_SERVICE`; without it, Android 11+ cannot find the speech engine.
- No third-party dependencies. Plain `Activity`, framework Material theme, adaptive vector icon (white circle with a blue play triangle on #0B47C2).

## Environment

| Item | Version |
|---|---|
| Language | Java 17 (wrapper), plain JavaScript (page) |
| Android Gradle Plugin | 8.5.2 |
| Gradle | 8.9 (no wrapper is included; the CI step installs it) |
| compileSdk and targetSdk | 34 |
| minSdk | 26 (Android 8.0) |
| Package name | fi.kuuntele.app |

Project layout:

```
settings.gradle, build.gradle, gradle.properties
app/build.gradle
app/src/main/AndroidManifest.xml
app/src/main/java/fi/kuuntele/app/MainActivity.java
app/src/main/assets/index.html
app/src/main/assets/js/*.js
app/src/main/res/values/themes.xml, values-night/themes.xml
app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml, drawable/ic_launcher_foreground.xml
.github/workflows/build-apk.yml
```

## How to get the APK

### Option 1: GitHub Actions (nothing to install)
1. Create a new GitHub repository and upload every file in this folder, including the hidden `.github` folder.
2. GitHub builds automatically on every push (Actions tab, workflow "Build APK").
3. When the run is green, open it and download the artifact "Kuuntele-apk". Unzip it to get `app-debug.apk`.

### Option 2: Android Studio
1. Open this folder in Android Studio (latest stable). Accept any prompt to add a Gradle wrapper.
2. Build, Build App Bundle(s) or APK(s), Build APK(s).
3. The file appears in `app/build/outputs/apk/debug/app-debug.apk`.

### Installing on the phone
Copy the APK to the phone, open it, and allow "Install unknown apps" for the app used to open it. For speech, the phone needs a Finnish voice: Settings, Text-to-speech output, Speech Services by Google, Install voice data, Suomi.

## Status

- The web page is tested in Chrome: no script errors; number, time and price checking works; light and dark themes render.
- The Android wrapper has NOT been compiled yet (it was written without an Android SDK). Expect possibly small build fixes. If the build fails, read the error, fix the smallest thing, and keep the structure.

## Rules for any change

1. Keep the interface free of bullet characters (•, ·) and slashes (/) in visible text. The owner asked for this.
2. Keep the plain, unslopped look: no gradients, glassmorphism, emoji icons or decorative extras. One blue (#0B47C2), white, dark ink, a red (#C8243C) only for wrong answers.
3. Keep tap targets at least 44 px and input text at least 16 px. Keep the tutorial to three short steps. Do not add buttons to the main screen; new settings go in the Practice sheet.
4. Do not change the Finnish number function `fi(n)` unless fixing a real error. It is correct for 0 to 99 999 (compound words written together, "sata" and "tuhat" for 100 and 1 000, partitive "sataa" and "tuhatta" above that).
5. Edit `index.html` and `js/*.js` in place; do not add a bundler, framework or npm build.
6. Speech must keep working offline through Android's engine.

## Ideas for later (only if asked)

- A spoken-clock mode ("puoli kolme", "varttia yli kaksi").
- Phone numbers and dates.
- A history of missed items to practise again.
- A release build signed with the owner's own key.

## Update: dialogues, YKI, hands-free, progress, reminders, letter gaps

- `js/dialog.js`: 6 Kokkola dialogues (checkout, bus, Centria, doctor, café shift, huoltoyhtiö). Pick a reply or answer with the mic (`AndroidSTT` through `window.__sttHook`). A wrong reply shows why and stays in the scene.
- `js/extra.js`:
  - YKI practice: reading, listening (2 plays max), writing (checklist and model), speaking (30 s think, 60 s speak, model).
  - Hands-free mode: slow, pause to repeat, normal speed, loops over sentences the learner has reached.
  - Progress sheet: tap the day counter; shows streak, 7 days, lessons, words, skills and the reminder time.
- Pronunciation check: a mic button on the "Say it" step in Listen and read, words recognised are coloured green.
- Letter gaps: each vocab group of 4 now goes teach, pick, gap, type. The gap step hides 3 or 4 vowels or consonants.
- Android: `ReminderReceiver.java` (alarm, notification, reschedule after reboot), bridge `AndroidRemind.set(h, m, text)` and `cancel()`. Manifest adds POST_NOTIFICATIONS and RECEIVE_BOOT_COMPLETED; Android 13+ asks for notification permission when the reminder is turned on.
- `js/ctx.js`: one "In a sentence" card for every grammar unit, shown before the mixed practice. It says where the form goes in the sentence and gives 3 example sentences, with the form highlighted and a translation below.
- `js/motion.js`: animations only (screen and sheet entrances, answer stagger, right and wrong feedback, finish ring, path beacon, short vibration on a wrong answer). Turned off by the system "reduce motion" setting. Manifest adds VIBRATE.
- Auto-advance: a right answer moves on after about 1.2 s (1.8 s for sentences), waiting for the spoken word to finish. Next fills while it waits; tapping it skips the wait. Wrong answers always wait.
- Sounds: synthesized with Web Audio in `motion.js` (`chime('ok' | 'no' | 'win')`). Switch in every (i) sheet, saved as `S.snd`.
- Font: Inter variable, bundled in `assets/fonts` (latin, latin-ext, vietnamese). No network font.
- Line breaks: balanced lines; a filled blank keeps its full stop on the same line.
- Android: new adaptive icon (speech bubble with ö), Android 12+ splash theme in `values-v31` and `values-night-v31`, WebView background matches the page so there is no white flash.

## Update: study tools (`js/study.js`)
- `XT` registry in `learn.js`: an exercise type registers `render(e)`, `submit()` (true = handled) and optional `label()`.
- Long-term review: intervals 1 min, 10 min, 1 day, 3 days, 1 week, 3 weeks, 2 months (`IV` in `numbers.js`). Every lesson item answered right joins at 1 day. Keys: `g` (lesson item), `mp` (sound pair), `w` (saved word). `gDue` and `dueEntry` cover all three.
- Sound pairs: `MP` (16 pairs), node "Short and long sounds" after Basics, items reuse the dictation play button.
- Dictation: Practice row, 8 sentences from reached lessons, strict check, letter-level diff with notes on ä ö, length and missing words.
- Quick answers: 3 spoken questions after each dialogue (`QA`), mic on Android, typing elsewhere.
- Saved words: "Save this word" in the story word card; reviews show the word blanked in its own sentence.
- Checkpoints: a mixed test after every 10 path stops (`CPS`), level shown in Progress.
- Mistake notebook: last 40 wrong answers (`S.miss`), shown in Progress with "Practise these again".
- New units: `puhe2` (everyday spoken Finnish), `fam` (word families). New readings: `r11` port news, `r12` slippery streets, `r13` language café.
- Settings live in every (i) sheet (`#sets`): language, voice speed (`S.speed`), daily goal (`S.goal`, `GOAL()`), text size (`S.big`, `html.big`), auto-advance (`S.auto`), sounds (`S.snd`). Hidden on Progress and on word cards.
- Info icon: outline circle with an italic i, same everywhere.
- Word reviews rotate between letter gaps, typing and picking.
- `js/vex.js`: an example sentence for every vocabulary word (`VEX`, [ ] marks the word), else a real sentence from a lesson or story. A "In a sentence" card (`vctx`) follows each group of four words.
- Settings now in two groups. Learning: daily goal, voice, hide the meaning (`S.hideTr`, blurred until tapped or answered), auto-advance. Look and sound: language, theme (`S.theme`: auto, light, dark), text size, sounds.
- How it works uses icon rows (`infoCard` takes objects `{ ic, h, s | html }`).
- `js/align.js`: `DICT` (every word list in the app plus `MEAN` for teaching-table words), `meanOf(word)`, and `pairTr(translation, finnishWords, extra)` which marks the words in the English or Vietnamese line that carry the meaning of the marked Finnish word. Used in teach examples, "In a sentence" cards, vocabulary sentence cards, and when a word is tapped in a story.
- Teaching tables show the meaning under the first word of each row.
- Word by word: `il(text)` in `align.js` shows each Finnish word with a short meaning under it. Used in example rows, "In a sentence" cards, vocabulary sentence cards, hands-free. `DICT` now holds person forms of every verb in `CV`, and lookups undo endings and consonant gradation.
- Person tables (minä, sinä... with an ending column) get a header (Who, Ending, Result) and the result is split into stem + ending.
- Swipe a teaching card to the left to move on (same as the main button).
- Hands-free on Android listens after "Say it aloud" and colours the words it heard, then plays the sentence again.
- UX audit pass: path row shows the percent with no chevron; checkpoint diamonds keep the tick upright; tables skip the small meaning when the row already has a meaning column; vocabulary rows show the word and meaning once; highlights skip punctuation (`.ilw`); dark mode quiz background is deep navy; dialogue bubbles sit on the background and show their meaning unless "hide meaning" is on; YKI passages use regular weight; short and long sound pairs sit side by side; listening card is one line; Progress sheet has no button and every sheet closes by tapping outside.
- Navigation motion (`motion.js`): the screen or sheet being left is replaced by a still copy (`freeze`, class `.ghost`) that animates away and removes itself on animationend. Going deeper slides the new screen in from the right over the copy (`.gunder`); going back slides the copy off to the right (`.gout`). Sheets slide up solid and slide back down on close; only the backdrop fades. The edge swipe shows Home underneath (`.peek`) and follows the finger. Copies swallow taps while they move. Path rows no longer scale when pressed, so the line and dots never shift. The path rows only rise in once, at launch.
- Home in chapters (`lobby.js` `chapters`, `CHN`): each chapter ends with its checkpoint. Only the chapter with the next lesson is open; the others are one row with a segmented bar. Rows show the kind of lesson. The line is blue only up to the first lesson not yet done.
- Review (`review.js`): per-item intervals in `schedule` (numbers.js: `ivl`, `ease`, `ok`, `lapses`, `fails`; answers before the due time do not move the plan). Words climb a ladder by `ok`: pick, gap, type, listen, then a sentence (`sentItem`, lesson and story lines first). Grammar reviews use `GEN2` half the time once known. An item missed 4 times gets a "closer look" card first (`revEntries`, `leechCard`). Over 40 due (`REVFIRST`), Continue starts a review. Progress shows today and tomorrow. Practice has "Review aloud" when speech recognition exists (`XT.spk`).
- Settings: daily reminder moved here (Android only), sound toggle covers vibration, Backup saves and restores a JSON file (`AndroidBackup` bridge with the system file picker; the web uses a download and a file input).
- `more.js`: Finnish voice banner on Home (`AndroidTTS.installVoice()` opens the system voice download; `onResume` checks again), word search at the top of Practice (`findWords`, uses `meanKey` to undo endings and `CV` for verb forms), "Look things up" panel (`#ref`: grammar tables `REF`, everyday phrases `PHR`), real-life missions per chapter (`MIS`, shown inside the open chapter, sheet `#msv`), placement test (`startPlace`, gate cards `XT.plg`, 4 questions per chapter), reminder shows a due word (`AndroidRemind.word(text, key)`, tap opens `__openReview`), YKI mock exam (`startMock`, 30 minute clock, part scores), study calendar in Progress (`calHtml`).
- Dialogues on Android: options hidden until "Show the options", so the learner speaks first.
- Home (i) is now just Settings with a one-line vowel colour legend.
- Gestures (`motion.js`): swipe left on a lesson card or after an answer to go on, swipe right between two teaching cards to go back, drag any sheet down, drag the full-screen panels (`#ls`, `#ref`) down or from the left edge, swipe sideways in Look things up to switch tabs, left edge on the numbers screen goes home, Escape closes the top layer, a light haptic tick when a swipe commits. Vertical drags never trigger a swipe (the direction locks after 10px).
- Hold any word with a meaning under it (`.il`) for a small card: meaning, dictionary form, lesson, play, save (`wordPop` in `more.js`). It closes on a tap outside, a scroll, Back or Escape, or when the screen changes.
- Settings sheet has no legend now.
- Wrong answers always explain: `autoWhy` in `learn.js` names the subject and its ending (hän = he or she), or falls back to the beat's rule. "You:" shows for picked answers too. Pronoun meanings use "hoặc" so `shortMean` keeps both (anh ấy hoặc cô ấy).
- Settings in three tabs (`#stabs`: Learning, Display, Data); the first-run sheet is Settings and closes with a tap outside or Back.
- Vocabulary part 2 (`js/vocab2.js`, `V2`): 26 topics, 364 words, A1 to B2, each with `lvl` and its own example sentence (`VEX2`, merged into `VEX` in `b2.js`). Survival phrases (`w_help`) come second on the path.
- B2 grammar (`js/grammar2.js`): `b2agt` agent participle -ma, `b2tava` must be done -tava, `b2temp` after doing -tua, `b2ref` said that -van/-neen, `b2fin` in order to -kseen, `b2ind` questions inside a sentence, `b2der` building words, `b2more` mitä ... sitä. Beats, pictures and context cards in `js/b2.js`.
- Path (`lobby.js`): first word units spread over A1 and A2 as before, newer ones over their own level (`CEFR`). Chapters (`study.js`) never cross a level; each level is cut into chapters of about ten. Chapter names come from the first grammar lesson in the chapter (`CHN` keyed by unit id, `chapName`). Missions hang on a lesson id (`MIS[0]`), so they follow it.
- Meanings: `MEAN2` in `b2.js` (hand-written forms for the new sentences) and `MWE` in `align.js` (fixed expressions shown as one chunk with one meaning: Ole hyvä, Ei se mitään, mitä enemmän ...). A capital after . ! ? is not read as a name.
- Phrasebook: "Everyday basics" group first (Anteeksi, Tarvitsen apua, En ymmärrä, Missä on vessa ...).
- Flashcards (`js/fc.js`): Practice, Review group. Topic picker `#fcp` (learning now first, others by level, saved words, Finnish first or meaning first, `S.fc`). Deck `#fcd`: tap to flip, swipe or buttons, Again returns the card 3 or 4 cards later. Both feed `schedule` and the day count.
- Progress by email (`js/mail.js`): "Send by email" at the bottom of Progress opens the mail app with a filled-in report. Android uses `AndroidMail.send(subject, body)` (`MailBridge`, ACTION_SENDTO mailto with subject and text); the web opens a mailto link.
- Repo is now `khangkhangkhan-g/OpiOpi` (the old kuuntele-android repo is stale since 21.12). App id `fi.opiopi.app` (Java package and namespace stay `fi.kuuntele.app`). Gradle project `OpiOpi`. The workflow names the file `OpiOpi.apk` (artifact `OpiOpi-apk`) and passes the run number as `versionCode`. Debug builds are signed with the committed `app/opiopi-debug.keystore` (password `android`), so each new build installs over the last one.
