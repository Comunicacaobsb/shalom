# Etapas (sh-stepper)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra em que etapa da inscrição a pessoa está e quais já concluiu. As concluídas podem virar link para ela voltar e conferir.

Família: Formulário. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/stepper.html`.

## Exemplo para copiar

```html
<nav class="sh-stepper" aria-label="Etapas da inscrição no retiro">
  <ol class="sh-stepper__list">
  <li class="sh-stepper__step" data-state="done">
    <a class="sh-stepper__link" href="/inscricao/dados">
      <span class="sh-stepper__index" aria-hidden="true"><i data-sh-icon="confirmar"></i></span>
      <span class="sh-stepper__label">Dados</span>
      <span class="sh-stepper__state">Concluída</span>
    </a>
  </li>
  <li class="sh-stepper__step" data-state="done">
    <a class="sh-stepper__link" href="/inscricao/opcoes">
      <span class="sh-stepper__index" aria-hidden="true"><i data-sh-icon="confirmar"></i></span>
      <span class="sh-stepper__label">Opções</span>
      <span class="sh-stepper__state">Concluída</span>
    </a>
  </li>
  <li class="sh-stepper__step" aria-current="step">
    <span class="sh-stepper__index" aria-hidden="true">3</span>
    <span class="sh-stepper__label">Pagamento</span>
    <span class="sh-stepper__state">Em andamento</span>
  </li>
  <li class="sh-stepper__step" data-state="todo">
    <span class="sh-stepper__index" aria-hidden="true">4</span>
    <span class="sh-stepper__label">Confirmação</span>
    <span class="sh-stepper__state">A seguir</span>
  </li>
  </ol>
  <p class="sh-stepper__progress"><span class="sh-stepper__status">Passo 3 de 4 <span aria-hidden="true">·</span> Pagamento</span></p>
</nav>
```

## Quando usar

### Use quando

- A inscrição ou o pedido tem poucas etapas em ordem fixa.
- A pessoa precisa saber quanto falta antes de terminar.

### Prefira outra peça quando

- São partes do mesmo assunto, sem ordem: [Abas](tabs.md).
- Só importa quanto já foi feito: [Progresso](progress.md).
- São fatos que já aconteceram e os que vêm: [Linha do tempo](timeline.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-stepper` | Sim | O `<nav>`, com `aria-label` dizendo de que são as etapas |
| `sh-stepper__list` | Sim | O `<ol>` com todas as etapas, em ordem |
| `sh-stepper__step` | Sim | Um `<li>` por etapa |
| `sh-stepper__index` | Sim | O círculo com o número, ou o ícone `confirmar` na concluída. Leva `aria-hidden="true"` |
| `sh-stepper__label` | Sim | O nome curto da etapa |
| `sh-stepper__state` | Sim | O estado por extenso: Concluída, Em andamento, A seguir |
| `sh-stepper__link` | Se a etapa concluída pode ser revista | Um `<a href>` em volta do número, do nome e do estado |
| `sh-stepper__progress` | Se a peça pode ficar estreita, como no celular | A linha que aparece na versão estreita. Fica logo depois do `<ol>`, fora dele |
| `sh-stepper__status` | Se houver `sh-stepper__progress` | O texto “Passo 3 de 4” e o nome da etapa atual |

## Variantes

| Forma | Como montar | Quando usar |
|---|---|---|
| Com volta | `sh-stepper__link` nas etapas concluídas | A pessoa pode corrigir o que já preencheu sem perder nada |
| Sem volta | Número, nome e estado soltos no `sh-stepper__step` | Voltar não é possível, como depois de pagar |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Concluída | `data-state="done"` | Círculo cheio com o ícone de confirmar, e o trecho do trilho até ele fica colorido |
| Em andamento | `aria-current="step"`, sem `data-state` | Círculo vazado com anel duplo na cor de destaque e nome em negrito |
| A seguir | `data-state="todo"` | Círculo vazado simples e texto apagado |
| Cursor sobre a etapa com link | Automático | O círculo e o nome ganham a cor da marca |
| Foco no link | Automático, pelo teclado | Aparece o anel de foco em volta da etapa |

A peça não tem script. A página troca `data-state`, `aria-current`, os números e o texto de `sh-stepper__status` a cada etapa.

## No celular

A mudança depende da largura do espaço onde a peça está, não da janela. Abaixo de `28rem`, ficam só os círculos, e uma linha embaixo diz “Passo 3 de 4 · Pagamento”. Os nomes escondidos continuam sendo lidos pelo leitor de tela.

## Acessibilidade

- A lista é um `<ol>` completo em qualquer largura: o leitor de tela lê todas as etapas, na ordem.
- O estado tem forma, cor e palavra.
- O círculo mede 36px, e o link amplia a área de toque para 44px.
- Quem monta dá o `aria-label` ao `<nav>` e marca uma só etapa com `aria-current="step"`.
- Quem monta leva o foco ao título da nova etapa quando a tela troca sem recarregar.

## Regras

- **Sempre:** nomes curtos, de uma ou duas palavras.
- **Sempre:** o estado por extenso em `sh-stepper__state`.
- **Nunca:** link na etapa atual ou na que ainda vem.
- **Nunca:**`<div>` com clique no lugar do `<a>` para voltar.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-stepper-index-size` | Tamanho do círculo | `2.25rem` |
| `--sh-stepper-rail` | Cor do trilho ainda não percorrido | `var(--sh-border-hair)` |
| `--sh-stepper-index-bg` | Fundo do círculo. Os estados concluída e atual definem o próprio | `var(--sh-surface-default)` |
| `--sh-stepper-index-border` | Borda do círculo, com a mesma ressalva | `var(--sh-border-strong)` |
| `--sh-stepper-index-fg` | Cor do número, com a mesma ressalva | `var(--sh-text-muted)` |

| Atributo | Onde | O que faz |
|---|---|---|
| `data-state` | `sh-stepper__step` | `done` ou `todo` |
| `aria-current="step"` | `sh-stepper__step` | Marca a etapa atual |
| `aria-label` | `sh-stepper` | Nome das etapas para o leitor de tela |

A peça não dispara eventos.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-stepper` `sh-stepper__index` `sh-stepper__label` `sh-stepper__link` `sh-stepper__list` `sh-stepper__progress` `sh-stepper__state` `sh-stepper__status` `sh-stepper__step`
