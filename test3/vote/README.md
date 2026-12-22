# UNISANDA Awards 2026 – Players' Choice

The voting page for followers at `/test3/vote/` ("Awards 2026" in the pages menu on the links page). 16 awards in 3 sections:

1. **Main game awards:** Game of the Year, Best Indie Game, Best Multiplayer Game (online or co-op), Best Mobile Game, Best Ongoing Game, Most Anticipated Game
2. **Story, art and sound:** Best Story, Best Art Direction, Best Soundtrack, Best Character
3. **Best games by genre:** Action, Action-Adventure, RPG, Horror, Racing, Family

Each award has 5 nominees and a sixth choice, "Another game? Write its name".

- One vote per award, and any award can be skipped. The page remembers each visitor's choices on their device, shows them back, and lets them change a vote until voting ends.
- Votes are recorded in a Google Sheet through a small Google Apps Script (`apps-script.gs`). No paid service or API key.
- Until `endpoint` is set in `polls.js` the page is a **preview**: it works, but votes stay on the visitor's own device, and a banner says so.
- The nominees (five per award) are in `polls.js`. A slot can be left empty with `{ placeholder: true }`; it then shows as "Nominee N" with a "Placeholder" label.

## Changing the awards and nominees

Edit `polls.js` (each field is explained at the top of the file). Each nominee is a name, or `{ name, cover }` with a cover image in `vote/covers/`. `other: true` adds the write-in choice. `open: false` or a `closes` date ends the voting. Change `id` to start a new round.

## Recording the votes (one-time setup, about 5 minutes)

1. Create a new Google Sheet (sheets.new) and name it, e.g. "Unisanda votes".
2. In the sheet: **Extensions → Apps Script**. Delete the sample code, paste all of `apps-script.gs`, and save.
3. In the editor, choose the function **setup** and press **Run**. Approve the permission prompt (it only asks for access to this spreadsheet). Three tabs appear in the sheet: **Votes**, **Results** and **Written**.
4. **Deploy → New deployment → Web app**. Set *Execute as*: **Me**, *Who has access*: **Anyone**. Press **Deploy** and copy the **Web app URL** (it ends in `/exec`).
5. Put that URL in `polls.js` as `endpoint: 'https://script.google.com/macros/s/…/exec'` and publish the site.

To check it is running, open the URL in a browser: it shows `{"ok":true,"service":"unisanda-vote"}`.

## Reading the results

- **Results** tab: every award with its nominees and the number of votes for each, most voted first.
- **Written** tab: the game names followers wrote themselves, per award, with the number of votes for each name. Names are shown in lower case so that "Hades" and "hades" count together; different spellings ("hades 2", "hades ii") stay separate rows, so merge those by eye.
- **Votes** tab: one row per vote with the time, award, choice, whether it was a nominee ("option") or written, the page language, and a random voter id.

Awards are listed by their id, which starts with the award's number (`01-goty`, `02-indie`, …), so the tabs follow the order of the page.

## Limits worth knowing

- "One vote" is per browser: the page gives each browser a random voter id and the script replaces that voter's earlier vote. Someone who clears their browser data or uses another device can vote again. That is normal for an open community vote without sign-in.
- The web app URL is public (it has to be, for the page to reach it), so someone determined could send fake votes. A hidden field drops simple bots, answers are limited to 60 characters, and anything a spreadsheet could run as a formula is stripped. If the numbers ever look wrong, the Votes tab shows the time and voter id of every row.
- After changing `apps-script.gs`, use **Deploy → Manage deployments → Edit → New version** so the same URL keeps working.
