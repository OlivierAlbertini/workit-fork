#!/usr/bin/env bash
# Instantané de l'API publique, à lancer après le build.
# Concatène les déclarations .d.ts publiées, dans un ordre stable, dans api/public-api.d.ts.
#   --check  (défaut) : échoue si l'API diffère de l'instantané versionné, et affiche le diff.
#   --update : réécrit l'instantané. Réservé à un humain : api/ est un chemin protégé pour l'agent.
set -euo pipefail
cd "$(dirname "$0")/.."
MODE="${1:---check}"
SNAP=api/public-api.d.ts

# Sortie tsc de chaque paquet publié (outDir lib), sans les tests.
list_dts() { find packages/*/lib -name '*.d.ts' -not -path '*/tests/*' -not -path '*/node_modules/*'; }

tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
while IFS= read -r f; do
  printf '// ===== %s\n' "$f"
  # Retire les commentaires de source map, sans effet sur l'API.
  grep -v '^//# sourceMappingURL=' "$f"
done < <(list_dts | LC_ALL=C sort) > "$tmp"

if [ ! -s "$tmp" ]; then
  echo "Aucune déclaration .d.ts trouvée : lancer le build d'abord." >&2
  exit 2
fi

case "$MODE" in
  --update) mkdir -p api; cp "$tmp" "$SNAP"; echo "Instantané mis à jour : $SNAP" ;;
  --check)
    if [ ! -f "$SNAP" ]; then echo "Pas d'instantané $SNAP : en créer un avec --update (humain)." >&2; exit 2; fi
    if diff -u "$SNAP" "$tmp"; then echo "API publique inchangée."; else
      echo "L'API publique a changé : à signaler dans la PR et à faire valider par un humain." >&2; exit 1; fi ;;
  *) echo "Usage : $0 [--check|--update]" >&2; exit 2 ;;
esac
