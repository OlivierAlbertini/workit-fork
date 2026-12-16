#!/usr/bin/env bash
# Portes de vérification de workit. Même script pour l'agent et pour le CI.
# Variable facultative : BASE_REF, branche de base pour les garde-fous (défaut origin/master).
set -euo pipefail
cd "$(dirname "$0")/.."

step() { printf '\n=== %s\n' "$1"; }

step "Garde-fous";    node scripts/check-guardrails.js "${BASE_REF:-origin/master}"
step "Installation";  npm ci
step "Audit";         npm run audit
step "Build";         npm run build
step "API publique";  bash scripts/api-snapshot.sh --check
step "Lint";          npm run lint
step "Tests";         npm test
step "OK : toutes les portes passent"
