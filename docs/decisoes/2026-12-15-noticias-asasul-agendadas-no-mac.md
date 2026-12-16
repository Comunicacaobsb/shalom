# Notícias da Asa Sul agendadas no Mac

**Data:** 15/12/2026 · **Situação:** decidido pelo João.

## Contexto

O `asasul/data/noticias.json` alimenta a seção de notícias da Asa Sul, de Taguatinga e de Santa Maria. Ele
copia os 3 cards da página `https://comshalom.org/brasilia/`. Desde 27/09/2026 o comshalom.org devolve 403
para pedidos vindos dos servidores do GitHub, e o agendamento em `.github/workflows/asasul-news.yml` foi
pausado em 08/11/2026.

Em 14/12/2026 o JSON ainda batia com a página: os cards de lá são escolhidos à mão pela equipe do portal e
mudam poucas vezes por mês. A API do portal não tem categoria ou tag de Brasília que sirva de alternativa.

## Opções avaliadas

1. Pedir à equipe do comshalom.org que libere o robô. Resolve na raiz, mas depende de terceiros.
2. Criar um módulo de notícias no painel `/admin/` (Supabase). Exige migration pelo repo do Portal.
3. **Escolhida:** rodar o mesmo script agendado no Mac do João, que acessa o portal normalmente.

## Como funciona

- `scripts/mac/instalar-agendamento-noticias.sh` instala um LaunchAgent (`org.comshalom.brasilia.noticias-asasul`)
  que roda às 7h07, 13h07 e 19h07. Se o Mac estiver dormindo, roda ao acordar.
- `scripts/mac/atualizar-noticias-asasul.sh` usa um clone só dele (`~/.shalom-noticias`), alinha com a `main`,
  roda `scripts/update-asasul-news.py`, valida com `--check` e só faz commit e push se o JSON mudou.
- Log em `~/Library/Logs/shalom-noticias-asasul.log`. Remover: `instalar-agendamento-noticias.sh --remover`.

## Limites

- Só atualiza com o Mac ligado e com o git autorizado a fazer push na `main` (credenciais do João).
- Se o portal liberar o robô, basta reativar o `schedule` do workflow e remover o agendamento do Mac.
