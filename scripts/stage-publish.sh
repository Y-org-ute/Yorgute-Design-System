#!/usr/bin/env bash
# Põe na fila do npm (npm stage publish) cada pacote cuja versão ainda não tem tag.
# Quem publica de verdade é a Natasha, aprovando no npmjs.com com 2FA.
# Roda no fluxo Publicar; a tag no git marca "essa versão já foi pra fila".
set -euo pipefail

git fetch --tags --quiet
staged=0
for dir in packages/tokens packages/react; do   # tokens primeiro: o ds depende dele
  name=$(node -p "require('./$dir/package.json').name")
  version=$(node -p "require('./$dir/package.json').version")
  tag="$name@$version"
  if git rev-parse -q --verify "refs/tags/$tag" >/dev/null; then
    echo "· $tag já foi pra fila antes, pulando"
    continue
  fi
  echo "→ $tag indo pra fila do npm"
  npm stage publish -w "$name"
  git tag -a "$tag" -m "$tag"
  staged=$((staged + 1))
done

if [ "$staged" -gt 0 ]; then
  git push origin --tags
  echo "✓ $staged pacote(s) na fila. Aprove em npmjs.com, em cada pacote, na aba de versões em fila."
else
  echo "✓ nada novo pra publicar"
fi
