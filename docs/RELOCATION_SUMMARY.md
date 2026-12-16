# Relocation summary

Restore point: git tag `checkpoint-before-restructure`. Git history is intact.

| Before | Now |
|--|--|
| Project root | `web/` |
| `app/` pages | `web/src/app/(storefront)/` |
| `components/*` | `web/src/components/{ui,layout,navigation,homepage,products,commerce,teamwear,galleries,animations}`, one file per component |
| `lib/`, `data/` | `web/src/{lib,data,config,constants,services,stores,types}` |
| `public/assets/` | `web/public/images/{brand,hero,sports,products,campaigns,performance,teamwear,fabrics,lookbook}` with descriptive names |
| Next.js request handlers | `api/` (Flask). The old handlers were removed, and are in git history |
| Test scripts | `tests/e2e`, `tests/performance` |
| New in phase 2 | `web/src/components/viewer3d`, `web/src/motion/interactions`, `web/public/models`, `web/public/textures`, `scripts/development/garments` |

Duplicates: none left. Not created because they would be empty: `tests/integration` (API tests are in `api/tests`), and the research, design and report folders, which are single files in `docs/`.
