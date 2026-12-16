#!/usr/bin/env bash
# Builds the site for release. Publishes nothing. Set API_URL and NEXT_PUBLIC_SITE_URL first.
set -euo pipefail
: "${API_URL:?Set API_URL to the address of the Flask API}"
: "${NEXT_PUBLIC_SITE_URL:?Set NEXT_PUBLIC_SITE_URL to the public address of the site}"
cd "$(dirname "$0")/../../web"
npm ci && npm run lint && npm run typecheck && npm run build
echo "Build ready in web/.next. Follow DEPLOYMENT_GUIDE.md to release it."
