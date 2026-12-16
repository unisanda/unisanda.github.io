# Community vote

A voting page for followers at `/test3/vote/`: a few categories (e.g. best indie game of the year), each with a list of options and a "write another game" box. It's in the pages menu on the links page as "Vote".

- One vote per category. The page remembers each visitor's choice on their device, shows it back, and lets them change it until voting ends.
- Votes are recorded in a Google Sheet through a small Google Apps Script (`apps-script.gs`). No paid service or API key.
- Until `endpoint` is set in `polls.js` the page is a **preview**: it works, but votes stay on the visitor's own device, and a banner says so.

## Changing the categories and options

Edit `polls.js` (each field is explained at the top of the file). Options can be plain names, or `{ name, cover }` with a cover image in `vote/covers/`. `other: true` adds the write-in box. `open: false` or a `closes` date ends the voting. Change `id` to start a new round.

## Recording the votes (one-time setup, about 5 minutes)

1. Create a new Google Sheet (sheets.new) and name it, e.g. "Unisanda votes".
2. In the sheet: **Extensions → Apps Script**. Delete the sample code, paste all of `apps-script.gs`, and save.
3. In the editor, choose the function **setup** and press **Run**. Approve the permission prompt (it only asks for access to this spreadsheet). Two tabs appear in the sheet: **Votes** and **Results**.
4. **Deploy → New deployment → Web app**. Set *Execute as*: **Me**, *Who has access*: **Anyone**. Press **Deploy** and copy the **Web app URL** (it ends in `/exec`).
5. Put that URL in `polls.js` as `endpoint: 'https://script.google.com/macros/s/…/exec'` and publish the site.

To check it is running, open the URL in a browser: it shows `{"ok":true,"service":"unisanda-vote"}`.

## Reading the results

- **Results** tab: every category with its choices and the number of votes, most voted first. Written answers appear there too, counted by the exact text.
- **Votes** tab: one row per vote with the time, category, choice, whether it was an option or written, the page language, and a random voter id.

Written answers are counted as typed, so "Hades 2" and "hades II" are separate rows; merge them by eye when reading the results.

## Limits worth knowing

- "One vote" is per browser: the page gives each browser a random voter id and the script replaces that voter's earlier vote. Someone who clears their browser data or uses another device can vote again. That is normal for an open community vote without sign-in.
- The web app URL is public (it has to be, for the page to reach it), so someone determined could send fake votes. A hidden field drops simple bots, answers are limited to 60 characters, and anything a spreadsheet could run as a formula is stripped. If the numbers ever look wrong, the Votes tab shows the time and voter id of every row.
- After changing `apps-script.gs`, use **Deploy → Manage deployments → Edit → New version** so the same URL keeps working.
