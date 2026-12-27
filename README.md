# villcabo.github.io

Personal site of Bismarck Villca: <https://villcabo.github.io/>. Next.js static export, in Spanish (`/`) and English (`/en/`), with a three.js card that follows the scroll.

```bash
bun install
bun run dev        # http://localhost:3000
bun run typecheck
bun run build      # writes out/
bun run preview    # serves out/ on http://localhost:4173
```

## Where things live

| Path | Contents |
|---|---|
| `src/content/` | All the copy, one file per language |
| `src/components/` | Page sections |
| `src/stage/` | The 3D card: geometry, textures and the pose for each section |
| `src/lib/seo.ts` | Metadata, language alternates and structured data |

Career entries marked `pending` in `src/content/` show up in development only.

Pushing to `main` builds and publishes through `.github/workflows/deploy.yml`. In the repository settings, Pages must use **GitHub Actions** as its source.
