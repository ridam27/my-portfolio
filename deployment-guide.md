# Deployment Guide

This project uses **Next.js (App Router) + JavaScript + SCSS + GSAP** and deploys cleanly to **Vercel** with zero extra configuration.

---

## 1. Pre-Deployment Checklist

Before pushing to production, double-check:

- **Assets in `public/images/`:**
  - `ridam-portrait.webp` — hero cutout portrait
  - `ridam-avatar.webp` — top-left avatar
  - `ridam-resume.pdf` — CV download target
  - Remove any unused raw `.png`/`.jpg` originals so the repo stays lightweight.
- **Git safety:** Confirm `.env*`, local database files, and keys are ignored in `.gitignore` (never commit secrets).
- **Local production build:** Verify there are no compile or lint errors:

```bash
npm run build
npm run start
```

Open `http://localhost:3000` and test desktop + mobile viewports before deploying.

---

## 2. Deploy to Vercel (Recommended)

### Option A — Via GitHub (Automatic Deploys)

1. Push your project to a GitHub repository:
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```
2. Go to [vercel.com](https://vercel.com), sign in, and click **Add New → Project**.
3. Import your `ridam-portfolio` GitHub repository.
4. Keep the detected defaults:
   - **Framework Preset:** `Next.js`
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next` (default)
   - **Install Command:** `npm install`
5. Click **Deploy**.

Every future `git push` to `main` automatically triggers a new production deployment, and pull requests get preview URLs.

### Option B — Via Vercel CLI

```bash
npm install -g vercel
vercel
```

For a production release directly from your terminal:

```bash
vercel --prod
```

---

## 3. Environment Variables (When Adding a Database Later)

1. Keep a local `.env.local` file for development (already ignored by `.gitignore`).
2. Optionally commit a `.env.example` file with empty placeholder keys so the required variable names are documented.
3. In Vercel, open your project → **Settings → Environment Variables**, add the same keys for **Production** (and **Preview** if needed), and redeploy.

---

## 4. Custom Domain (Optional)

1. In Vercel, go to **Settings → Domains**.
2. Enter your domain (e.g., `ridamsatkar.com`) and click **Add**.
3. Update your domain registrar's DNS records with the values Vercel provides.
4. HTTPS (SSL) is provisioned automatically.

---

## 5. Post-Deployment Verification

After the live `https://` URL is up, test:

- **Preloader & reveal choreography:** Hard-refresh (`Ctrl+Shift+R`) and verify the `RS.` curtain wipe and hero entrance play smoothly.
- **Resume download:** Click **Download CV** and confirm `Ridam-Satkar-Resume.pdf` downloads cleanly.
- **Desktop interactions:** Custom circle cursor contrast/enlargement, portrait tilt, and both button hover effects.
- **Mobile & tablet (over HTTPS):**
  - Gyroscope depth parallax works *(requires HTTPS—it is blocked on plain `http://192.168.x.x` LAN URLs)*.
  - On iOS Safari, tap the hero once to grant motion sensor permission.
  - 2-line hamburger menu opens/closes cleanly and reloads start from the top.
- **Icons:** Confirm `↗` and `↓` SVG arrows look crisp and consistent on both desktop and mobile.

---

## 6. Troubleshooting

- **`next build` fails with missing `.next/` manifest errors:** Stop any running `npm run dev` server first so it doesn't conflict with the `.next/` folder, delete `.next/`, and re-run `npm run build`.
- **Old image or styles still showing after updating:** Hard-refresh the browser (`Ctrl+Shift+R`) to bypass cache.
- **Gyroscope not reacting on mobile:** Confirm you are visiting the `https://` Vercel URL (not `http://`), check that **Reduced Motion** / **Animation effects** isn't enabled on the device, and tap the hero once on iOS Safari.
