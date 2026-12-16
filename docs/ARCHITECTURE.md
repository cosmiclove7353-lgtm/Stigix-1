# Architecture

```
Browser ──> Next.js (web/) ──/api/*──> Flask (api/) ──> database
              static pages               │
                                         └─> webhook of your choice (CRM, email)
```

- **web/**: Next.js, React, TypeScript. 159 pages built ahead of time. Product data lives in `src/data/*.json`, the same files that seed the API database.
- **api/**: Flask, SQLAlchemy, SQLite by default, PostgreSQL through `DATABASE_URL`. Takes quote requests and team designs, checks uploads by content, limits rates, checks the request's origin, and gives staff a token-protected list. No admin screen yet.
- The browser only talks to the site; Next.js passes `/api/*` on.
- Quote bag, wishlist, recently viewed and account details stay in the visitor's browser.

## 3D
`ProductMedia` (tabs) and the quick view open `Product360Viewer`, which checks for WebGL 2 and then downloads `GarmentViewer`.

| Part | Job |
|--|--|
| `GarmentViewer` | Scene, light, state, keyboard |
| `GarmentModel`, `MaterialController` | Shape; artwork, weave, lining |
| `CameraController` | Orbit, inertia, limits, views, close-ups |
| `ViewerControls`, `FabricInspection`, `Hotspots` | Buttons and markers |
| `FullscreenViewer` | One dialog that sits in the page or covers it, so the scene is never rebuilt |
| `ModelLoadingState`, `ViewerFallback` | Waiting, and devices without 3D |

Nothing 3D downloads before someone asks. Drawing happens only when something moves, and stops off screen. A page never has more than one card preview open.

## Folders
`docs/references` holds the photograph replacement list. Empty folders from the requested tree were left out; add them when there is something to keep in them.
