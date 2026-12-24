---
name: shalom-ds
description: Cria e muda telas do Shalom Brasília (Portal, Inscrições, site) só com o Shalom Design System. Use sempre que a tarefa mexer em HTML, CSS, JSX ou TSX visível, em tela, página, componente, cor, ícone, ilustração, tema de evento ou texto de interface, mesmo que o pedido não cite o design system.
---

# Shalom DS

O sistema já tem as peças, as cores, as letras, os ícones e as cenas. Você monta com eles. Não desenha de novo. A exceção é a ilustração: cada situação nova pede a sua cena, criada ou adaptada (regra R39).

## Antes de escrever

1. Leia `_shalom-ds/LEIA-PRIMEIRO.md` e `_shalom-ds/REGRAS.md`, inteiros.
2. Em `_shalom-ds/ESCOLHA.md`, ache a tela-modelo mais parecida e copie de `_shalom-ds/telas/`.
3. Para cada peça, abra `_shalom-ds/componentes/<peça>.md` e copie o exemplo inteiro. Só existe a classe que está na ficha.
4. Cor, espaço, raio, letra e tempo saem de `_shalom-ds/TOKENS.md`. Ícone, cena e tema, de `_shalom-ds/ICONES-E-CENAS.md`.
5. O texto da tela segue `_shalom-ds/ESCRITA.md`.

## Antes de entregar

1. `node _shalom-ds/conferir.mjs <arquivos que você mudou>` termina com zero erro. Mostre o resultado.
2. Leia cada aviso: corrija ou diga por que fica.
3. `node _shalom-ds/ver.mjs <arquivo.html>` ou, com o projeto no ar, `node _shalom-ds/ver.mjs http://localhost:…/rota`. Ele abre a tela em cinco larguras, no claro e no escuro, abre cada janela e mede. Corrija até não sobrar problema.
4. **Olhe as imagens que ele salvou**, uma a uma, com a ferramenta de leitura. A primeira versão quase sempre tem algo a corrigir.
5. Use a tela como a pessoa usaria: envie o formulário vazio, com erro e certo; toque duas vezes; desfaça. O `ver.mjs` faz os gestos: `--passo="tocar Enviar" --passo="escrever Nome = Joana" --passo="tocar Enviar"`.

## Nunca

- Criar classe `sh-*`, token, cor, ícone ou variante.
- Escrever `.sh-*` no CSS da página para mudar uma peça. A única exceção é contornar um defeito dela, como manda a R03.
- Trazer outra biblioteca de peças, ícones ou fontes.
- Editar `ds/`, `public/ds/` ou `_shalom-ds/`: são cópias geradas.

Faltou alguma coisa? Pare e escreva `FALTA NO DS`, no formato de `LEIA-PRIMEIRO.md`. Não crie uma parecida.

## Tela da versão 2

Se a tela carrega `/ds/v2/`, ela continua na versão 2 até ser migrada inteira. Uma tela nunca mistura arquivos das duas. O caminho para a versão 3 está em `_shalom-ds/MIGRACAO.md`.
