# STIGIX

Custom sports apparel storefront for https://stigix.net/. Quote requests, team kit designer and interactive 3D garments. **This is a rebuild that has not been released. The live site is untouched.**

Needs Node 22, Python 3.12 or newer.

```
scripts/setup/install.sh        # once
scripts/development/start.sh    # site on http://localhost:3000, API on :5000
scripts/development/check.sh    # lint, types, build, API tests
```
On Windows, use Git Bash or WSL.

| Folder | Holds |
|--|--|
| `web/` | Next.js site |
| `api/` | Flask API |
| `docs/` | Audit, inventories, design, motion, 3D, test report |
| `scripts/` | Setup, development, deployment, 3D model builder |
| `tests/` | Browser tests |

Staff login for the request list: `cd api && .venv/bin/flask create-staff you@example.com`.

Start with [Architecture](docs/ARCHITECTURE.md), [Deployment](DEPLOYMENT_GUIDE.md), [3D requirements](docs/3D_ASSET_REQUIREMENTS.md) and [Testing](docs/TESTING_REPORT.md).
