# Botão (sh-btn)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Faz uma ação: inscrever, salvar, cancelar. O cheio é a ação principal; sem variante, ele já nasce secundário.

Família: Ações. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/btn.html`.

## Exemplo para copiar

```html
<div class="sh-cluster">
  <button type="button" class="sh-btn sh-btn--primary">
    <span class="sh-btn__label">Confirmar presença</span>
  </button>
  <a class="sh-btn" href="/programacao">
    <i data-sh-icon="agenda" class="sh-btn__icon"></i>
    <span class="sh-btn__label">Ver a programação</span>
  </a>
</div>
```

## Quando usar

### Use quando

- A pessoa faz algo: salvar, inscrever, cancelar, excluir.
- Um link é o próximo passo da página e merece destaque.

### Prefira outra peça quando

- É ligar ou desligar um filtro: [Filtro em pílula](chip.md).
- São várias ações sobre o mesmo item: [Menu](menu.md).
- A ação precisa ficar à mão enquanto a tela rola, no celular: [Botão flutuante](fab.md).
- É um link no meio de um texto: use `<a>` comum.

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-btn` | Sim | O botão. É `<button>` quando age na tela e `<a href>` quando leva a outra página |
| `sh-btn__label` | Se houver ícone ou espera junto do texto | O texto, com verbo e objeto. Botão só de texto pode levar o texto direto |
| `sh-btn__icon` | Não | Um ícone, antes ou depois do texto |
| `sh-btn__spinner` | Se a ação demora | Só aparece com `data-loading="true"`. Vai junto de `sh-spinner` |

## Variantes

| Classe | Como é | Quando usar |
|---|---|---|
| `sh-btn--primary` | Cheio | A ação principal. Uma por área da tela |
| Sem classe ou `sh-btn--secondary` | Fundo suave, sem contorno | O padrão, ao lado da principal ou sozinho |
| `sh-btn--ghost` | Sem fundo parado | Voltar sem mudar nada, barra de ferramentas |
| `sh-btn--accent` | Cheio, na cor de destaque | Doação e convite afetivo. Um por tela |
| `sh-btn--danger` | Cheio, na cor de perigo | Apagar ou desfazer algo sem volta |
| `sh-btn--link` | Sublinhado, sem fundo | A ação mais leve, perto de um texto ou lista |
| `sh-btn--glass` | Vidro | Só sobre foto ou ilustração, dentro de `data-sh-surface="scrim"` |

| Classe | O que muda |
|---|---|
| `sh-btn--sm` | 36 de altura, com área de toque de 44 |
| Sem classe | 44 de altura |
| `sh-btn--lg` | 52 de altura, para a ação de uma página de evento |
| `sh-btn--icon` | Quadrado, só com o ícone. Exige `aria-label` |
| `sh-btn--block` | Ocupa a largura toda |
| `sh-btn--pill` | Pontas redondas |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Desligado | `disabled` no botão, `aria-disabled="true"` no link | Perde a cor e não responde. No `sh-btn--ghost`, só o texto apaga, sem caixa |
| Carregando | `data-loading="true"` e `aria-busy="true"` | O ícone dá lugar ao girador e o texto continua |
| Ligado | `aria-pressed="true"` | Fica mais fundo. Com `data-sh-toggle`, o clique já troca o valor |
| Apertado | Automático | Encolhe de leve |

## Acessibilidade

- A área de toque tem 44 por 44, mesmo no pequeno.
- O botão só com ícone precisa de `aria-label` dizendo o que ele faz.
- Enquanto carrega, o texto fica na tela para o leitor de tela continuar sabendo qual é a ação.
- No link, `aria-disabled="true"` avisa que está desligado, mas não impede o clique: tire também o `href`.
- Na variante de destaque, o texto tem contraste de 7 para 1.

## Regras

- **Sempre:** verbo e objeto no texto, como “Excluir inscrição”. A cor de perigo não explica sozinha o que será apagado.
- **Sempre:**`type="button"`, ou `type="submit"` no botão que envia o formulário.
- **Nunca:** dois botões cheios na mesma área.
- **Nunca:**`<div>` ou `<span>` com cara de botão.
- **Nunca:** cor, altura ou raio próprios. Para outra altura, use o ajuste `--sh-btn-size`.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-btn-size` | Altura | `var(--sh-touch-target)` |
| `--sh-btn-padding-inline` | Respiro dos lados | `var(--sh-space-5)` |
| `--sh-btn-font-size` | Tamanho do texto | `var(--sh-font-size-md)` |
| `--sh-btn-icon-size` | Tamanho do ícone | `var(--sh-icon-size-md)` |
| `--sh-btn-radius` e `--sh-btn-corner` | Raio e canto, sempre os dois juntos | `var(--sh-radius-control)` e `var(--sh-corner-control)` |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-btn` `sh-btn--accent` `sh-btn--block` `sh-btn--danger` `sh-btn--ghost` `sh-btn--glass` `sh-btn--icon` `sh-btn--lg` `sh-btn--link` `sh-btn--pill` `sh-btn--primary` `sh-btn--secondary` `sh-btn--sm` `sh-btn__icon` `sh-btn__label` `sh-btn__spinner`
