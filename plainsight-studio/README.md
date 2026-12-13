# Plainsight Studio: agency service landing prototype (UX-002)

Fictional agency prototype: responsive landing page with services, quote request flow, error, empty and success states. Plain HTML, CSS and JavaScript, no build step.

## Run locally
```
cd public && python3 -m http.server 8000
```
Open http://localhost:8000

## Push to GitHub
```
git init && git add . && git commit -m "UX-002 agency landing prototype"
git branch -M main
git remote add origin https://github.com/<your-username>/plainsight-studio.git
git push -u origin main
```

## Deploy on Render
1. Render dashboard: New, then Blueprint, pick the repo, Apply (uses `render.yaml`).
2. Or: New, then Static Site. Build command: empty. Publish directory: `public`.
3. Your URL looks like `https://plainsight-studio.onrender.com`.

## Files
`public/` site, `docs/IMPLEMENTATION_NOTES.md` notes, `presentation/` PPTX.
