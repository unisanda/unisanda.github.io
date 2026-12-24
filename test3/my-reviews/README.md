# My reviews

Game reviews, opened from "My reviews" on the links page (`/test3/my-reviews/`), and from the "MOHD's review" button on a game's card in My games.

- `my-reviews/`: the list of all reviews
- `my-reviews/<id>/`: one page per review, e.g. `cronos-lazarus/`

## Adding a review

1. Add an entry to `reviews.js` (fields are explained at the top of the file): game, `type` (`'quick'` or `'full'`), `score` out of 10, and `body`, the review text. Each string is a paragraph; `{ h: 'Heading' }` starts a section in a full review. `translation` holds the same review in the other language.
2. Make a folder named after the `id` with the round artwork from the post (`art.webp`) and, optionally, a screenshot for behind the score (`shot.jpg`).
3. Copy `cronos-lazarus/index.html` into the new folder and change `data-review="cronos-lazarus"` and the title/description lines at the top.
4. In `../my-games/games.js`, add `review: '<id>'` to the game so its card links to the review.

The page layout follows the review posts: the round artwork, the score over a screenshot, and the text in a "تجربتي / My experience" box. Interface text switches between English and Arabic; the review text switches too when the entry has a `translation`, otherwise it stays in the language it was written in, with a short note.
