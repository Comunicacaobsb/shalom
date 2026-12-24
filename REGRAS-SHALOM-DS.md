# Shalom DS neste repositório

Vai criar ou mudar uma tela? Comece por **`_shalom-ds/LEIA-PRIMEIRO.md`**. Vale para pessoa e para IA.

| Preciso de | Está em |
|---|---|
| O caminho, do pedido à tela conferida | `_shalom-ds/LEIA-PRIMEIRO.md` |
| O que pode e o que não pode | `_shalom-ds/REGRAS.md` |
| Escolher a tela-modelo e a peça | `_shalom-ds/ESCOLHA.md` |
| Copiar uma tela inteira | `_shalom-ds/telas/` |
| Copiar uma peça, com todas as classes dela | `_shalom-ds/componentes/` |
| Cor, espaço, letra, raio e tempo | `_shalom-ds/TOKENS.md` |
| Ícones, cenas e temas | `_shalom-ds/ICONES-E-CENAS.md` |
| Escrever os textos da tela | `_shalom-ds/ESCRITA.md` |
| Passar uma tela da versão 2 para a 3 | `_shalom-ds/MIGRACAO.md` |
| Conferir o que escrevi | `node _shalom-ds/conferir.mjs <arquivo ou pasta>` |
| Ver e medir a tela pronta | `node _shalom-ds/ver.mjs <arquivo.html ou http://localhost:…>` |
| Usar a tela, um gesto por vez | O mesmo, com `--passo="tocar Enviar"` para cada gesto |

## O que não muda

1. **Use só o que existe.** Classe, token e ícone que não estão no catálogo não existem. Faltou? Escreva `FALTA NO DS` e avise, sem criar uma parecida. A exceção é a ilustração: situação nova pede a própria cena, criada ou adaptada (regra R39).
2. **`ds/` e `_shalom-ds/` são cópias geradas.** O que for editado aqui se perde. A fonte é o repositório `Comunicacaobsb/shalom-design-system`.
3. **O conferidor e o `ver.mjs` terminam sem problema** antes de qualquer entrega, e alguém olhou as imagens.
4. **Uma tela carrega uma versão só.** Quem está em `/ds/v2/` fica nela até a tela inteira passar para `/ds/v3/`.
5. **A tela abre no claro.** O escuro é escolha da pessoa, com `data-theme="dark"` no `<html>`.

Se uma regra atrapalhar um pedido, diga qual é e pergunte. Não abra exceção em silêncio.
