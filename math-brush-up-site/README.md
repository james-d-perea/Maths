# Math Brush-Up

A simple, playful math practice site for Eve (11) and Isla (13). Each day they get
a fresh set of 5 problems tailored to their level. Right answer → emojis fill the
screen. Wrong answer → a friendly "try again" and another shot at it.

No build tools, no backend — it's just static HTML/CSS/JS, so it's a perfect fit
for GitHub Pages (free hosting straight from your repo).

## What's inside

```
index.html              Landing page with links for Eve and Isla
eve.html                Eve's daily practice (multiplication, division,
                         fractions, decimals, word problems)
isla.html                Isla's daily practice (two-step equations,
                         percentages, fractions, ratios, order of operations)
assets/style.css        Shared bright/playful styling
assets/app.js           Shared engine: daily problem generation, answer
                         checking, emoji celebration, progress + streaks
assets/eve-problems.js  Eve's problem generators
assets/isla-problems.js Isla's problem generators
```

Progress and streaks are saved in the browser's local storage on whatever
device each kid uses, so it works per-device without needing any accounts or
a server.

## Setting it up on GitHub Pages

You said you already have a GitHub repo in mind — here's how to get this live.

### 1. Add the files to your repo

If you're starting a brand new repo:

1. Go to [github.com/new](https://github.com/new), give it a name (e.g. `math-brush-up`), and create it.
2. On your computer, download the files from this conversation into a folder.
3. Open a terminal in that folder and run:

   ```bash
   git init
   git add .
   git commit -m "Add Math Brush-Up site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

If you already have a repo cloned locally, just copy these files into it, then:

```bash
git add .
git commit -m "Add Math Brush-Up site"
git push
```

### 2. Turn on GitHub Pages

1. On GitHub, open your repo and click **Settings**.
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Under **Branch**, choose `main` and folder `/ (root)`, then click **Save**.
5. GitHub will show a message like "Your site is live at
   `https://YOUR_USERNAME.github.io/YOUR_REPO/`". It can take a minute or two
   the first time.

### 3. Share the links

Once it's live:

- Landing page: `https://YOUR_USERNAME.github.io/YOUR_REPO/`
- Eve's direct link: `https://YOUR_USERNAME.github.io/YOUR_REPO/eve.html`
- Isla's direct link: `https://YOUR_USERNAME.github.io/YOUR_REPO/isla.html`

You can bookmark the direct links on each kid's device so they can jump
straight into practice.

## Making changes later

Any time you push a new commit to `main`, GitHub Pages automatically
rebuilds the live site within a minute or two — no extra steps needed.

Some easy tweaks if you want to adjust things later:

- **Change the number of daily problems**: in `eve.html` / `isla.html`, edit
  the `count: 5` value in the `initPractice({...})` script at the bottom.
- **Add or change problem types**: edit `assets/eve-problems.js` or
  `assets/isla-problems.js`. Each generator is a small function that returns
  `{ question, answer }`.
- **Change colors/theme**: edit `assets/style.css` — the color variables are
  at the very top of the file.

## Notes

- Problems are generated from the date, so both kids get the *same* set of 5
  problems all day (if they reload or check back later that day, it's the
  same set), and a brand-new set appears automatically the next day.
- After finishing the daily 5, there's a "Practice more now" button for
  unlimited bonus rounds that don't affect the daily streak tracking.
- Everything runs in the browser — no data is sent anywhere, and there's no
  login or tracking beyond the local browser storage used for streaks.
