# Bruern Gaming Hub

A static gaming site: no build step and no server code. Upload this folder to any static host.

## Put it online (free, with GitHub Pages)
1. Create a **public** repository named `bruern-gaming-hub` on GitHub and upload these files to it.
2. In the repository, open **Settings > Pages**. Set Source to "Deploy from a branch", choose `main` and `/ (root)`, then Save.
3. After a minute the site is live at `https://<your-username>.github.io/bruern-gaming-hub/`.

## Adding or changing games
Edit `games.js`. Each entry is either:
- `url`: a hosted game, shown in an embedded frame, or
- `local`: a folder under `games/` holding an `index.html`.
Add `newTab: true` if the host blocks embedding. An empty `url` shows the game as "not available yet".
`tags` holds extra search words.

## Test locally
    python3 -m http.server 8000   # then open http://localhost:8000
