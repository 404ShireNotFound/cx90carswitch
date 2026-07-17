# Julia's Car Switch — Analysis Site

A small two-page website evaluating whether to switch Julia's 2025 Mazda CX-90
for a smaller, more fuel-efficient vehicle.

- **`index.html` — The Money.** The financial analysis, with a 2026 / 2027 / 2028
  trade-timing toggle, net cash to switch, payback, and the "cost of waiting."
- **`comparison.html` — The Cars.** Basic info, pros/cons, and an interactive
  weighting tool: drag the importance sliders and the four models re-rank live.

Everything is plain static HTML/CSS/JS — no build step, no dependencies to install.
Fonts load from Google Fonts over the web.

## Publish it on GitHub Pages

1. Create a new repository on GitHub (e.g. `julia-car-switch`).
2. Upload the contents of this folder — `index.html`, `comparison.html`, and the
   `assets/` folder — to the root of the repo. (Drag-and-drop on github.com works,
   or use git: `git init`, `git add .`, `git commit -m "site"`, `git push`.)
3. In the repo, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Set the branch to **main** and the folder to **/ (root)**, then **Save**.
6. Wait a minute, then visit `https://<your-username>.github.io/julia-car-switch/`.

The site opens on **The Money** page; the nav links switch between the two pages.

## Editing the numbers

All the data lives in one place: **`assets/data.js`**.

- `TRADE_IN` — the CX-90 trade-in value for each year (currently $39k / $34k / $30k).
- `MODELS` — each car's price, mpg, yearly savings, pros/cons, and the 0–10
  ratings that feed the comparison sliders.
- Candidate prices inflate ~3%/yr automatically (see `priceForYear`).

Change a value there and both pages update — no other files need editing.

*Estimates as of July 2026. Cash purchase assumed. Not financial advice. The one
number to firm up before deciding is the actual CX-90 trade-in offer.*
