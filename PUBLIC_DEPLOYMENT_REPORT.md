# SiteFormer Public Deployment Report

Generated: 2026-06-30 12:49:42 UTC

## Deployment Readiness

Status: **Ready for public static deployment**

Target public URL: `https://demo.epoae.com`

The demo is packaged as a static website under `siteformer_demo/`. It does not require a Python server, reconstruction scripts, GIS processing, or any local service after deployment.

## Active Campus Model

- Campus DAE: `./public/assets/campus_terrain_smooth.dae`
- Campus FBX: `./public/assets/campus_terrain_smooth.fbx`
- Campus preview: `./public/assets/campus_terrain_smooth_preview.png`
- Terrain smoothing report: `./public/assets/campus_terrain_smooth_report.json`

## Public Assets

- Public asset root: `./public/assets/`
- Total public assets in manifest: `50`
- Total manifest asset size: `30.51 MB`
- Manifest files:
  - `deployment_asset_manifest.json`
  - `public/assets/deployment_asset_manifest.json`

## Audit Results

- Missing public files: `0`
- Invalid public asset URLs: `0`
- App asset references checked: `45`
- Missing app-referenced assets: `0`
- Duplicate campus DAE/FBX assets: `0`
- Static HTTP asset checks: `50 / 50` returned HTTP 200
- DAE downloads: verified HTTP 200
- FBX downloads: verified HTTP 200
- Contact sheets and comparison images: verified HTTP 200
- Browser smoke test: direct static open produced a nonblank screenshot
- Browser smoke test: static HTTP render produced a nonblank screenshot
- JavaScript syntax check: `node --check siteformer_demo/app.js` passed

## Deployment Files Updated

- `app.js` now loads active assets from `./public/assets/`.
- `vercel.json` defines MIME headers for DAE, FBX, JSON, PNG, JPG, and JPEG assets.
- `README_DEPLOYMENT.md` includes GitHub, Vercel, and custom-domain deployment steps.
- Stale duplicate campus artifacts were removed from the public bundle.

## Notes

Copied JSON reports retain original generation provenance metadata, but the browser-facing asset URLs used by the dashboard are public-relative paths under `./public/assets/`.

## Remaining Issues

None.
