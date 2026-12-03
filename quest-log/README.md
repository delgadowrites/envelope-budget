# Quest Log

Lesson panel for building the Envelope Budget app. Scaffolding only: it never writes your code.

## Setup (once)

1. In `envelope-budget/`, create `index.html` (VS Code: type `!` and press Tab) and an empty `script.js`.
2. At the bottom of `<body>`, add these two tags, in this order:

   ```html
   <script src="script.js"></script>
   <script src="quest-log/quest-log.js"></script>
   ```

3. Open `index.html` with **Live Server** (right-click → Open with Live Server). Quest 1-6 reads `index.html` from the server, so double-clicking the file won't work for that check.

## Files

| File | What it is |
|---|---|
| `quest-log.js` | The panel |
| `quest-log.css` | The panel's styles (they only affect the panel) |
| `quests.js` | The quests, one chapter at a time |

- Progress is saved in `localStorage` under `ql-progress`. To start over: Firefox DevTools → Storage → Local Storage → delete `ql-progress`.
- To ship the app without the panel, delete the `quest-log/quest-log.js` tag. The app keeps working.
