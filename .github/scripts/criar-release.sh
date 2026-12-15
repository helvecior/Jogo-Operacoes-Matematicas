#!/usr/bin/env bash
# Cria a tag e a release de uma versão do jogo, com o arquivo do jogo daquela versão anexado.
# Usado pelos workflows release.yml (versão nova) e releases-antigas.yml (versões que ficaram sem release).
#
# Uso: criar-release.sh <tag> <commit> <arquivo no commit> <nome do anexo> <título> <resumo> <latest: true|false>
# Com SIMULAR=1, só mostra o que faria, sem falar com o GitHub.
set -euo pipefail

tag=$1 commit=$2 arquivo=$3 anexo=$4 titulo=$5 resumo=$6 latest=$7
versao=${tag#v}
site='https://helvecior.github.io/Jogo-Operacoes-Matematicas/'
historico='https://github.com/helvecior/Jogo-Operacoes-Matematicas/blob/main/docs/versoes-e-pedidos.md'

# A tag não pode existir apontando para outro commit: isso daria uma release com o jogo errado.
if git rev-parse -q --verify "refs/tags/$tag" >/dev/null; then
  atual=$(git rev-list -n 1 "$tag")
  if [ "$atual" != "$commit" ]; then
    echo "::error::A tag $tag já existe e aponta para o commit ${atual:0:7}, não para ${commit:0:7}. Nada foi feito."
    exit 1
  fi
fi

pasta=$(mktemp -d)
git show "$commit:$arquivo" > "$pasta/$anexo"

cat > "$pasta/notas.md" <<NOTAS
$resumo

**▶ Jogar a versão mais atual:** $site

**Jogar esta versão ($versao):** baixe o arquivo \`$anexo\`, anexado abaixo, e abra no navegador. Funciona sem internet.

Detalhes em [docs/versoes-e-pedidos.md]($historico).
NOTAS

echo "Release $tag · $titulo (commit ${commit:0:7}, anexo $anexo com $(wc -c < "$pasta/$anexo") bytes, latest=$latest)"
if [ "${SIMULAR:-0}" = 1 ]; then
  cat "$pasta/notas.md"
  exit 0
fi

gh release create "$tag" "$pasta/$anexo" \
  --target "$commit" \
  --title "$tag · $titulo" \
  --notes-file "$pasta/notas.md" \
  --latest="$latest"
echo "Criada: $tag"
