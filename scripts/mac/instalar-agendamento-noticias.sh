#!/bin/bash
# Instala (ou reinstala) o agendamento das notícias da Asa Sul no launchd do Mac.
# Roda 3 vezes por dia (7h07, 13h07 e 19h07). Se o Mac estiver dormindo no
# horário, o launchd roda quando ele acordar.
#   Instalar:    scripts/mac/instalar-agendamento-noticias.sh
#   Remover:     scripts/mac/instalar-agendamento-noticias.sh --remover
#   Rodar agora: launchctl kickstart gui/$(id -u)/org.comshalom.brasilia.noticias-asasul
#   Log:         ~/Library/Logs/shalom-noticias-asasul.log

set -euo pipefail
LABEL="org.comshalom.brasilia.noticias-asasul"
PLIST="$HOME/Library/LaunchAgents/$LABEL.plist"
SCRIPT_DIR="$HOME/Library/Application Support/shalom-noticias"
SCRIPT="$SCRIPT_DIR/atualizar-noticias-asasul.sh"
LOG="$HOME/Library/Logs/shalom-noticias-asasul.log"
DOMAIN="gui/$(id -u)"

launchctl bootout "$DOMAIN/$LABEL" 2>/dev/null || true

if [ "${1:-}" = "--remover" ]; then
  rm -f "$PLIST" "$SCRIPT"
  echo "Agendamento removido."
  exit 0
fi

# Copia o script para fora do repositório, para o agendamento não depender
# de onde (ou se) o repositório está clonado.
mkdir -p "$SCRIPT_DIR" "$HOME/Library/LaunchAgents" "$HOME/Library/Logs"
cp "$(cd "$(dirname "$0")" && pwd)/atualizar-noticias-asasul.sh" "$SCRIPT"
chmod +x "$SCRIPT"

cat > "$PLIST" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>$LABEL</string>
  <key>ProgramArguments</key>
  <array><string>/bin/bash</string><string>$SCRIPT</string></array>
  <key>StartCalendarInterval</key>
  <array>
    <dict><key>Hour</key><integer>7</integer><key>Minute</key><integer>7</integer></dict>
    <dict><key>Hour</key><integer>13</integer><key>Minute</key><integer>7</integer></dict>
    <dict><key>Hour</key><integer>19</integer><key>Minute</key><integer>7</integer></dict>
  </array>
  <key>StandardOutPath</key><string>$LOG</string>
  <key>StandardErrorPath</key><string>$LOG</string>
</dict>
</plist>
PLIST

launchctl bootstrap "$DOMAIN" "$PLIST"
echo "Agendamento instalado: $LABEL (log em $LOG)"
