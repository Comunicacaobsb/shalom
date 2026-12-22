# Alternador (sh-segmented)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Troca entre duas a quatro visões do mesmo conteúdo, como lista e semana. Só uma fica marcada, e todas ficam à vista.

Família: Ações. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/segmented.html`.

## Exemplo para copiar

```html
<div class="sh-segmented" role="radiogroup" aria-label="Ver a escala da vigília como">
  <label class="sh-segmented__option">
    <input class="sh-segmented__input" type="radio" name="visao" value="lista" checked>
    <span class="sh-segmented__label">Lista</span>
  </label>
  <label class="sh-segmented__option">
    <input class="sh-segmented__input" type="radio" name="visao" value="semana">
    <span class="sh-segmented__label">Semana</span>
  </label>
  <label class="sh-segmented__option">
    <input class="sh-segmented__input" type="radio" name="visao" value="mes">
    <span class="sh-segmented__label">Mês</span>
  </label>
</div>
```

## Quando usar

### Use quando

- São duas a quatro formas de ver o mesmo conteúdo.
- Os nomes são curtos, de uma ou duas palavras.
- É uma escolha curta de formulário, como o vínculo da pessoa.

### Prefira outra peça quando

- São partes diferentes do mesmo assunto: [Abas](tabs.md).
- Dá para ligar várias ao mesmo tempo: [Filtro em pílula](chip.md).
- É ligar ou desligar algo: [Chave](switch.md).
- São mais de quatro opções: [Seleção](select.md).
- Cada opção precisa de explicação ou preço: [Opção em cartão](option-card.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-segmented` | Sim | O trilho que junta as opções. Leva `role="radiogroup"` e um nome |
| `sh-segmented__option` | Sim | Cada opção, um `<label>` |
| `sh-segmented__input` | Sim | O rádio escondido. Todos do grupo têm o mesmo `name` |
| `sh-segmented__label` | Não | O nome da opção, num `<span>` |
| `sh-segmented__icon` | Não | Um ícone antes do nome |

## Variantes

| Forma | Como é | Quando usar |
|---|---|---|
| Sem classe extra | Cada opção parte da largura do texto, com no mínimo 5,5rem, e o trilho ocupa a linha | O padrão |
| `sh-segmented--stretch` | Tira a largura mínima de cada opção | Espaço estreito. Não iguala as larguras |
| `sh-segmented--lg` | Opção de 44 de altura e letra maior | Escolha em destaque, tocada com pressa |

Dentro de um formulário, também vale `<fieldset class="sh-segmented">` com um `<legend class="sh-visually-hidden">` no lugar do `role` e do `aria-label`.

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Marcada | `checked` no rádio | Fundo próprio e sombra leve. Em navegador recente, o fundo desliza até a nova |
| Desabilitada | `disabled` no rádio | Perde a cor e não pode ser marcada |
| Com erro | `data-state="error"` no `sh-field` ou `sh-fieldset` em volta | O trilho ganha a linha de erro. Escreva a mensagem no campo |
| Foco | Automático, pelo teclado | Anel de foco na opção |

## No celular

Com quatro opções, no celular ele vira dois por dois sozinho. Nos outros casos, o que não cabe na linha desce para a seguinte e ocupa o espaço. Use nomes curtos.

## Acessibilidade

- São rádios de verdade: Tab entra no grupo, e as setas trocam a opção.
- Dê nome ao grupo com `aria-label` ou `aria-labelledby`.
- A área de toque tem 44, mesmo com o desenho menor.
- Ícone sozinho precisa de texto escondido com `sh-visually-hidden` dentro da opção.
- No tema claro, a diferença de cor entre a marcada e o trilho é pequena. A sombra ajuda a ver o estado: não a tire.

## Regras

- **Sempre:** uma opção já marcada quando é troca de visão.
- **Sempre:** um `name` diferente para cada alternador da página.
- **Nunca:** mais de quatro opções.
- **Nunca:** para executar uma ação, como salvar ou excluir.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-segmented-min` | Largura mínima de cada opção | `5.5rem` |
| `--sh-segmented-bg`, `--sh-segmented-fg` e `--sh-segmented-border` | Fundo, texto e linha da opção. A marcada e o cursor já trocam sozinhos | Transparente e cores do tema |
| `--sh-segmented-track-border` | Linha do trilho | `var(--sh-border-subtle)` |

A peça não tem atributos nem eventos próprios. Ouça o evento `change` do rádio.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-segmented` `sh-segmented--lg` `sh-segmented--stretch` `sh-segmented__icon` `sh-segmented__input` `sh-segmented__label` `sh-segmented__option`
