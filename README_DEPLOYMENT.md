# SiteFormer Demo Deployment

This directory is a production-ready static website for `https://demo.epoae.com`. It contains only the investor dashboard code and a self-contained copy of the generated demo assets under `public/assets/`.

No reconstruction pipeline, Python server, GIS processing, local filesystem path, or local service is required after deployment.

## Active Campus Model

- DAE: `public/assets/campus_terrain_smooth.dae`
- FBX: `public/assets/campus_terrain_smooth.fbx`
- Preview: `public/assets/campus_terrain_smooth_preview.png`
- Report: `public/assets/campus_terrain_smooth_report.json`

## A. GitHub Push

1. From the repository root, review the deployment files:
   ```bash
   node --check siteformer_demo/app.js
   ```
2. Commit only the demo deployment package changes:
   ```bash
   git add siteformer_demo
   git commit -m "Prepare SiteFormer demo for public deployment"
   git push origin main
   ```
3. Do not add or run reconstruction scripts for this deployment. The demo consumes the already-copied static assets in `siteformer_demo/public/assets/`.

## B. Vercel Deployment

1. In Vercel, create or open the SiteFormer demo project.
2. Import the GitHub repository.
3. Set the project root directory to `siteformer_demo`.
4. Framework preset: `Other`.
5. Build command: leave empty.
6. Install command: leave empty.
7. Output directory: `.`.
8. Deploy.

The included `vercel.json` sets MIME headers for `.dae`, `.fbx`, `.json`, `.png`, `.jpg`, and `.jpeg` assets.

## C. Connect `demo.epoae.com`

1. Open the Vercel project settings.
2. Go to **Domains**.
3. Add `demo.epoae.com`.
4. Add the DNS record that Vercel provides at the DNS host for `epoae.com`.
5. Wait for Vercel to verify the domain and issue HTTPS.
6. Open `https://demo.epoae.com` and run the demo with **Analyze Site**.

## Static Asset Contract

- Dashboard code: `index.html`, `styles.css`, `app.js`.
- All browser-loaded demo assets: `public/assets/...`.
- Deployment manifest: `deployment_asset_manifest.json` and `public/assets/deployment_asset_manifest.json`.
- Engineering Building 1 DAE/FBX downloads are copied into `public/assets/`.
- Campus DAE/FBX downloads are copied into `public/assets/`.

## Local Static Verification

The site is static. It can be opened directly as HTML or served by any static host. For a browser smoke test without a local server:

```bash
firefox --headless --window-size 1440,1200 --screenshot /tmp/siteformer_demo_static.png file://$PWD/siteformer_demo/index.html?autorun=1
```

For HTTP header checks that mirror Vercel/static hosting behavior, any temporary static file server can be used; it is not part of the deployed app.
