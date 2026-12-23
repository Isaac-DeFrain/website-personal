#!/usr/bin/env bash
# Mirror .github/workflows/build-deploy.yml build job (deploy steps omitted).
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$root"

install_deps=0
while [[ $# -gt 0 ]]; do
  case "$1" in
    --install)
      install_deps=1
      ;;
    -h | --help)
      echo "Usage: scripts/local-ci.sh [--install]"
      echo ""
      echo "  --install  Run npm ci before checks (matches CI install step)"
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      exit 1
      ;;
  esac
  shift
done

if [[ "$install_deps" -eq 1 ]]; then
  npm ci
fi

npm run lint:sh
npm run fmt:check
npm run lint
npm run check
npm run build
