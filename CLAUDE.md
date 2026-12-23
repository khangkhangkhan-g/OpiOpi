# OpiOpi: working rules

OpiOpi is a Finnish-learning app for a Vietnamese learner living in Kokkola. It runs as an Android WebView app. The web app lives in `app/src/main/assets` (`index.html` plus `js/`). Read `HANDOFF.md` for the file map, the build steps and what each feature does.

## UI rules from the owner
- Use as few buttons as possible. Combine features behind one button or one sheet.
- Keep instructions short and dense, and put them behind the (i) button.
- Never show "•", "·" or "/" in visible text.
- An explanation goes on its own line below the text it explains, never on the same line.
- Use as few words as possible. Explain with tables and flowcharts.
- Teach the basics before testing. Show the visual teach card before the questions.
- Highlight Finnish words inside explanations. Don't leave all text white.
- Keep one type scale and consistent sizes for boxes and text.
- Keep everything inside the app. Don't link out to other sites or apps.
- No AI features. Add content by hand.
- The app has two UI languages, English and Vietnamese. Every visible string needs both.

## Code rules
- The scripts are plain classic scripts that share one global scope. Load order in `index.html` matters, and code that runs at load must not use a `const` from a later file.
- Android bridges: `AndroidTTS`, `AndroidSTT` (results come back through `window.__sttHook`), `AndroidRemind`.
- After a change, run the whole lesson path in a headless browser and check that every answer is accepted and the page logs no errors.
