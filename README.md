# Principles of Management (server edition)

Revision game with accounts, private/public profiles, leaderboards, prestige, daily challenge, mock test and "beat a mate" duels.

## Run it
    node server/server.js          # Node 18+, no dependencies. Serves the site and the API on :3100
    PORT=8080 ADMIN_KEY=secret node server/server.js

Env vars: PORT, DATA (data.json path), ORIGIN (comma list, if the site is hosted elsewhere), ADMIN_KEY, MAX_USERS, STATIC.
Site on another host (e.g. GitHub Pages): set `API` in `js/config.js` to your server's `/api` address.

## Leaderboard
Each row shows username, prestige (★ P#), XP title (rank), questions answered, XP and % mastered. Tabs: all-time, this week, today. Private accounts never appear; they see a dashed "hidden" row with the rank they would have.

## New exam
Only `js/questions.js` changes (give it a new `id`). `node check.js` validates it.

## Tests
    node tests/server.test.js
    python3 tests/e2e.py   # needs Playwright; start the server first (see the top of the file)

## Settings
Gear button (top right, and the Me tab): colour themes (Dark default, Light, Warm paper, Ocean, Forest, Rose, High contrast, Match device), text size, reduce motion, reduce blur, easy-read font, colour-blind friendly colours. Stored on the device and, for logged-in players, as ~50 bytes on their account.

## Current setup (Rutherford Farm Park paper)
- Site: https://priestleycollege.github.io/business-practice/
- Exam date is set in `js/questions.js` (`examDate`); Mock Test length is `timing: { mockN, mockMin }` in the same file.
- Player progress is saved per exam `id`. Change the `id` for a new paper to put everyone back to level 1.

## Reconnecting the site to the server
The site finds the server through `server.json` (`{ "api": "https://<something>.trycloudflare.com/api" }`). It only needs fixing if the red dot next to "Sign in" appears or the console shows a failed `/api/ping`.

1. Check the server itself: `systemctl status business-practice` (should say active). Restart only this service if needed: `sudo systemctl restart business-practice`. Do NOT use `pkill -f server.js` (other servers on the machine use the same file name).
2. Check the tunnel link in `server.json` still works: open `<that address>/api/ping` in a browser. A short reply starting `{"ok":1` means it works.
3. If it shows a Cloudflare error, the tunnel restarted and its address changed. Find the new address in the tunnel's log, for example:
   `sudo journalctl -u <cloudflared service name> --no-pager | grep trycloudflare | tail -3`
   (find the service name with `systemctl list-units | grep -i cloudflared`). The tunnel for this site is the one pointing at port 3100.
4. Put the new address in `server.json` on GitHub, keeping `/api` on the end, and commit. The site updates in a minute or two.
5. If the browser console says "CORS" or "Access-Control-Allow-Origin" while `/api/ping` works, the site address is not in the server's allowed list. Edit `Environment=ORIGIN=...` in `/etc/systemd/system/business-practice.service` (comma-separated, domain only, no path, e.g. `https://priestleycollege.github.io`), then `sudo systemctl daemon-reload && sudo systemctl restart business-practice`.


## Installing as an app
Settings has an "Install the app" card. Android/Chrome/Edge show an **Install app** button; iPhone/iPad (Safari) show the "Share → Add to Home Screen" steps, because Apple does not allow a button. This uses `manifest.webmanifest`, `sw.js` and the icon PNGs in the main folder. All of them must be uploaded for the button to appear. The service worker only touches files from the site itself, never calls to the server. If you change the site name or icon, bump `CACHE = "pom-v1"` in `sw.js`.


## PINs
Accounts use a 5-digit PIN. The server still requires a password of 8+ characters, so the site sends `"bp-pin-" + PIN` (see `pinPw` in `js/app.js`). **Never change that prefix** once accounts exist, or everyone is locked out. Anything that is not exactly 5 digits is sent unchanged, so older accounts with long passwords (and passwords set with the admin `reset-password` command) still log in through "Older account with a longer password?". Sign-up defaults to Private.

## Multiplayer Mode
Challenges → Multiplayer Mode. Needs the updated `server.js` (it reports `mp: 1` from `/api/ping`; without it the page says multiplayer isn't switched on and everything else still works). Host picks 30 sec, 1, 3, 5, 7 or 10 min, and chooses to play or just show the leaderboard; players join with a 6-digit code and everyone gets the same questions. Names: a room name is optional (3-16 letters/numbers/spaces) and only lasts for that room; the host can remove players. Rooms live only in server memory, no timer runs when there are no rooms, and a quiet room warns after 7 minutes and closes 30 seconds later unless someone presses Keep room open.
