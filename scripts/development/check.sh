#!/usr/bin/env bash
# Every check that needs no browser: the same ones GitHub Actions runs.
set -euo pipefail
cd "$(dirname "$0")/../.."
(cd api && .venv/bin/ruff check . && .venv/bin/pytest -q)
(cd web && npm run lint && npm run typecheck && npm run build)
