#!/bin/bash
# Atualiza asasul/data/noticias.json a partir do Mac e publica na main.
#
# Roda num clone separado (padrão: ~/.shalom-noticias) para nunca mexer na sua
# cópia de trabalho. O comshalom.org bloqueia os servidores do GitHub (403),
# mas aceita a rede de casa; por isso o robô roda aqui, agendado pelo launchd.
# Instalação: scripts/mac/instalar-agendamento-noticias.sh

set -euo pipefail
export PATH="/usr/bin:/bin:/usr/sbin:/sbin:/opt/homebrew/bin:/usr/local/bin:$PATH"

REPO_URL="${SHALOM_NOTICIAS_REPO:-https://github.com/Comunicacaobsb/shalom.git}"
CLONE_DIR="${SHALOM_NOTICIAS_DIR:-$HOME/.shalom-noticias}"
FEED="asasul/data/noticias.json"

log() { echo "[$(date '+%Y-%m-%d %H:%M:%S')] $*"; }

if [ ! -d "$CLONE_DIR/.git" ]; then
  log "Clonando $REPO_URL em $CLONE_DIR"
  git clone --quiet --branch main "$REPO_URL" "$CLONE_DIR"
fi
cd "$CLONE_DIR"

# O clone é só do robô: sempre volta ao estado exato da main remota.
git fetch --quiet origin main
git checkout --quiet -B main origin/main
git reset --quiet --hard origin/main

python3 scripts/update-asasul-news.py
python3 scripts/update-asasul-news.py --check

if git diff --quiet -- "$FEED"; then
  log "Nenhuma notícia nova."
  exit 0
fi

git add -- "$FEED"
git -c user.name="Robô de notícias (Mac)" -c user.email="$(git config user.email || echo noreply@comshalom.org)" \
  commit --quiet -m "chore(asasul): atualiza notícias (agendamento no Mac)"
git push --quiet origin HEAD:main
log "Notícias atualizadas e publicadas."
