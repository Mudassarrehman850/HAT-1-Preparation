# HAT-I Prep site

A static study site for the HAT-I test. It's plain HTML, CSS and JavaScript, so there's no build step and nothing to install.

## Run it on your computer
Double-click `index.html`, or run this from inside this folder:

```
python -m http.server 5500
```

Then open http://localhost:5500.

## Put it online free with Vercel
First, create a free Hobby account at https://vercel.com yourself.

**Option A: Vercel CLI (quickest)**
```
npm i -g vercel
cd D:\Projects\Wb\hat-prep\site
vercel
```
Answer the prompts: link to your account, keep the defaults, and leave the build command empty. Run `vercel --prod` to publish the final link.

**Option B: GitHub + Vercel (auto-updates)**
1. Push this `site` folder to a GitHub repository.
2. In Vercel: **Add New → Project →** pick the repo. Choose framework **Other** and leave the build command empty.
3. Every later push updates the site automatically.

## Files
| File | What it holds |
|---|---|
| `index.html`, `style.css`, `app.js` | The app: navigation, quizzes, mock test, flashcards, progress |
| `data-basics.js` | How the paper works; maths without a calculator |
| `data-quant.js`, `data-quant2.js` | 14 quantitative lessons |
| `data-analytical.js` | 6 analytical lessons with worked puzzles |
| `data-verbal.js` | 5 verbal lessons, plus the 60-word vocabulary deck |
| `data-papers.js` | Past papers: official HEC samples (linked and solved), a practice paper, and the test-day lesson |

To add a question, copy any `{ q: ..., o: [...], a: ..., e: ... }` line in a data file. `a` is the index of the correct option: 0 = A, 1 = B and so on.

Progress is saved only in each visitor's own browser (localStorage).
