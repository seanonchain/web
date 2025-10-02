# seanbrennan.dev

This client powers **seanbrennan.dev**, a motion-forward personal site for Sean Brennan. It sits on top of the BHVR monorepo, which turned out to be a great foundation: the shared Bun + Vite + React stack let us move fast on the front end while keeping server and middleware hooks ready for future expansions—whether that is custom API routes, agent backends, or analytics collectors.

## Why BHVR worked well

- **Battery-included build tooling** – Vite handles the React + TypeScript pipeline with hot module reload and optimized production output, and Bun keeps install/build steps snappy.
- **Monorepo cohesion** – The repo already has `server` and `shared` workspaces, so we can introduce API handlers or shared types without re-architecting anything.
- **Easy deployment** – The client bundle compiles cleanly into `dist`, ready for Vercel. Server additions can ship as separate Edge Functions or Bun services when needed.

## Development

```bash
bun install      # install workspace deps
bun run dev      # turbo dev (client + server)
bun run dev:client
bun run build    # production build (client/dist)
```

The client lives in `client/`. Hero animation is powered by `unicornstudio-react`, and the left column mixes curated links with a compare slider to show recent visual iterations. Static assets (including the custom favicon) are in `client/public`.

## Next steps

- Add more agent-driven showcases or API integrations within the existing BHVR server workspace.
- Use the shared package for domain models once backend flows go live.
- Keep the deploy target pointed at Vercel with `bun run build` so future changes stay frictionless.
