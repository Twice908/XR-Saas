# VORA LABS — pitch site

Pitch site for VORA LABS, aimed at schools and tuition academies. Next.js 15 (static export), React Three Fiber,
Tailwind 4 and Motion. Every 3D block on the page is a drei `<View>` painted by one shared WebGL canvas.

```bash
pnpm install
pnpm dev      # http://localhost:3300
pnpm build    # static site in out/
```

## Deploy

`.github/workflows/deploy.yml` type-checks and builds every push and pull request, and deploys `main` to
GitHub Pages at https://twice908.github.io/XR-Saas/. The build sets `NEXT_PUBLIC_BASE_PATH=/XR-Saas`; links,
models, snapshots and video go through `withBase()` in `src/lib/paths.ts` so they work under that sub-path.
One-time setup: repository **Settings → Pages → Source: GitHub Actions**.

- **Copy and prices:** `src/lib/content.ts` (labs, rubric, points, plans).
- **3D models:** `public/models/*.glb`, optimised copies of `XR/mmaxr-assets/models` (meshopt + WebP textures).
- **Lab snapshots:** drop PNGs in `public/snapshots/` and add their paths to `SNAPSHOTS_READY` in `content.ts`;
  until then the hero window shows live mocks.
- **Walkthrough video:** `public/video/optics-walkthrough.mp4` (+ `optics-poster.jpg`). Placeholder until added.
- **Fonts:** Inter (body), Geist (headings, free stand-in for the paid ES Build Neutral), Geist Mono (labels).

## License

Proprietary, all rights reserved. See [LICENSE](LICENSE).
