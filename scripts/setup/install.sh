#!/usr/bin/env bash
# Installs both applications and prepares the local database. Run from anywhere.
set -euo pipefail
cd "$(dirname "$0")/../.."
python3 -m venv api/.venv
api/.venv/bin/pip install -q -r api/requirements-dev.txt
[ -f api/.env ] || cp api/.env.example api/.env
[ -f web/.env.local ] || cp web/.env.example web/.env.local
(cd api && .venv/bin/flask db upgrade && .venv/bin/flask seed)
(cd web && npm ci)
echo "Ready. Start everything with scripts/development/start.sh"
