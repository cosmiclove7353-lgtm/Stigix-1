#!/usr/bin/env bash
# Runs the API on :5000 and the site on :3000. Ctrl+C stops both.
set -euo pipefail
cd "$(dirname "$0")/../.."
trap 'kill 0' EXIT
(cd api && .venv/bin/flask run --port 5000) &
(cd web && npm run dev)
