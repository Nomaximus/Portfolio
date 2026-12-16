# Abdul Khaliq React Portfolio

A standalone React/Vite version of the portfolio. The original HTML portfolio in the parent folder remains unchanged. The app includes Home, About, Skills, Projects, Journey, and Contact pages.

## Publish this React portfolio to GitHub Pages

The `react-portfolio` folder is the repository root for this version. Open this folder itself in VS Code (not its parent folder), then:

1. Sign in to GitHub in VS Code.
2. Open **Source Control** and choose **Publish to GitHub**. Create a new repository; a public repository is the simplest option for a public portfolio.
3. Wait for the initial push to finish. The included GitHub Actions workflow builds and deploys the site whenever you push to the `main` branch.
4. On GitHub, open the repository's **Settings > Pages** and set **Build and deployment > Source** to **GitHub Actions**.
5. Open the Pages URL shown in **Settings > Pages** after the deployment workflow finishes.

The published portfolio is available at [https://nomaximus.github.io/Portfolio/](https://nomaximus.github.io/Portfolio/).

After setup, edit the files in this folder and use **Source Control > Commit** and **Sync Changes** in VS Code to publish updates. The older HTML portfolio outside this folder is not included in this React repository.

## Run locally

From this folder, run:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. Use the navigation to move between pages. The app uses hash-based routes and relative asset paths so it works under a GitHub Pages repository URL (for example, `https://username.github.io/repository/#/projects`). To create a production build, run `npm run build`; use `npm run preview` to preview that build locally.

## Included interactions

- Separate responsive pages with active navigation states
- Page transitions, scroll-triggered section/card reveals, and coordinated hover animations across the site
- Project search and category filtering
- Project screenshot galleries with per-project image counts, large cover previews, arrow/keyboard/swipe/scroll navigation, zoom/pan, and thumbnails
- An interactive, layered “My Approach” image deck with click, drag, arrow, and step controls
- Project details dialogs (close with Escape or click outside)
- Animated custom cursor enabled by default on desktop, with an interactive hover state and system-cursor toggle
- Copy-email action and Formspree contact form
- Social links on the Home and Contact pages, plus subtle CRT scanlines and hover glitch effects
- Motion respects the visitor's reduced-motion accessibility preference
- WebP-compressed portfolio images, lazy-loaded page code, and deferred offscreen screenshots
- Darker near-black page atmosphere with restrained maroon highlights

Optimized portfolio images are stored in `public/Img` so this app can be built independently of the original site; the original portfolio images in the parent `Img` folder are unchanged.

The social link destinations are copied from the original HTML portfolio. Its LinkedIn and TikTok links point to their general platform homepages; the Instagram link points to the `@aaliiiqq_` profile.

## Add project screenshots

Each project's `gallery` in `src/Pages.jsx` is a flexible list: add one object per picture, in the order you want them shown. To add or replace a screenshot:

1. Put the image in `public/Img` (for example, `public/Img/UniReserve-dashboard.png`).
2. Find that project's `gallery` array and add an entry:

   ```js
   { src: publicAsset('Img/UniReserve-dashboard.png'), label: 'Student dashboard', alt: 'Student dashboard showing upcoming bookings' }
   ```

3. Use a short `label` for the screen name and a descriptive `alt` for what the image shows. Leave `src` as `''` to show the coming-soon placeholder instead.

The first entry is the project card's cover image. Select it to open the gallery. Visitors can use the on-screen arrows, keyboard arrow keys, swipe, scroll, neighboring cards, or thumbnails to browse; zoom controls and drag-to-pan are also available. The gallery accommodates different image counts without any extra setup.
