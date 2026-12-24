# Portfolio: paisbru.com

Andres Tangarife's portfolio. Next.js 16, React 19 and TypeScript, self-hosted in
Docker behind a Cloudflare Tunnel.

The look is **retro-futuristic pixel art**: a workbench above a neon city. Every
object on it opens a project.

## How it is put together

| File | What it does |
|---|---|
| `src/lib/projects.ts` | **All projects.** The scene and both lists are drawn from it |
| `src/lib/scene.ts` | Both arrangements of the bench: the objects, their name tags, and everything that moves (notes, traffic, rain, lights) |
| `src/components/Workshop.tsx` | The scene and the bar below it |
| `src/components/ProjectPanel.tsx` | The panel that opens when an object is picked |
| `src/app/page.tsx` | The page |
| `src/app/globals.css` | All styles, plain CSS |
| `public/img/city.png`, `mask.png` | The wide bench, 960 × 410 pixels, and which object each pixel belongs to (see `PART` in `scene.ts`) |
| `public/img/city-tall.png`, `mask-tall.png` | The same objects on shelves, 390 × 530 pixels, for phones and other upright screens |

The scene is modelled in 3D, lit and turned into pixels with a tool of my own that
is not in this repository. A new picture always needs its matching mask.

## Adding or changing a project

- **Public code:** add it to `openProjects`.
- **Private code:** add it to `privateProjects`. This repository is public, so write
  only what may be public: what the project is, how its parts fit together in plain
  words, the tools, the status and a safe picture. No methods, part numbers, figures,
  story or real designs, and no link to the private repository.
- To put it on the bench too, add a spot to both arrangements in `scene.ts`.

## Rules of the page

- Every object shows its name and fits on the screen; nothing has to be scrolled sideways.
- Without JavaScript an object jumps to its project further down instead of opening the panel.
- With "reduce motion" on, the scene stands still.
- The scene stops drawing while it is off screen.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Deploy

```bash
docker compose -f /home/server_pc/docker/compose/portfolio.yml up -d --build --no-deps portfolio
```

The code is baked into the image, so nothing changes on the site until it is rebuilt.
cloudflared sends `paisbru.com` and `www.paisbru.com` straight to `portfolio:3000`.
