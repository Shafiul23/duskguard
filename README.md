# Duskguard · Stage 25

This branch starts from the saved Stage 25 profile and keeps subsequent progress in `duskguard.profile.stage25`. To restore the original snapshot at any time, paste the contents of `stage-25.txt` into the Save panel and select **Restore code**.

A side-scrolling tower defence game built with JavaScript, HTML Canvas and Web Audio.

Open index.html in a browser, or run `python3 -m http.server 8000` from the repository and visit http://localhost:8000. No build or dependencies required.

Deploy units with **1–5**, cast Fire Rain with **F** and pause with **Space**. Destroy Nightfall within 150 seconds. Spend gold between battles to improve your army, tower and mana recovery.

## Saves

Progress is browser-local and tied to the page origin. Use **Save → Copy save** to back it up. Paste a code into the Save panel and select **Restore code** to transfer progress. Reloading restarts the current battle.

## Source

- `engine.js` handles combat, waves and progression.
- `art.js` draws the battlefield and sprites.
- `ui.js` handles input, audio, menus, saving and the frame loop.
- `index.html` contains the interface and styles.
