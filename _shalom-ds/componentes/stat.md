# Número (sh-stat)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra um número importante, com o nome dele e quanto mudou: inscritos, vendas, pendências.

Família: Dados. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/stat.html`.

## Exemplo para copiar

```html
<div class="sh-grid sh-grid--auto" style="--sh-grid-min: 13rem">
  <div class="sh-panel" data-sh-surface="panel">
    <div class="sh-panel__body">
      <div class="sh-stat sh-stat--kpi">
        <p class="sh-stat__value">142</p>
        <p class="sh-stat__label">Inscritos no retiro</p>
        <span class="sh-stat__delta sh-stat__delta--positive">
          <i data-sh-icon="subir" class="sh-stat__delta-icon"></i>
          12 a mais nesta semana
        </span>
      </div>
    </div>
  </div>
  <div class="sh-panel" data-sh-surface="panel">
    <div class="sh-panel__body">
      <div class="sh-stat sh-stat--kpi">
        <p class="sh-stat__value">R$ 3.480</p>
        <p class="sh-stat__label">Vendas da livraria no mês</p>
        <span class="sh-stat__delta sh-stat__delta--positive">
          <i data-sh-icon="subir" class="sh-stat__delta-icon"></i>
          8% acima do mês passado
        </span>
      </div>
    </div>
  </div>
  <div class="sh-panel" data-sh-surface="panel">
    <div class="sh-panel__body">
      <div class="sh-stat sh-stat--kpi">
        <p class="sh-stat__value">6</p>
        <p class="sh-stat__label">Pagamentos pendentes</p>
        <span class="sh-stat__delta sh-stat__delta--down sh-stat__delta--positive">
          <i data-sh-icon="subir" class="sh-stat__delta-icon"></i>
          4 a menos que ontem
        </span>
        <p class="sh-stat__hint">Aqui, cair é bom</p>
      </div>
    </div>
  </div>
</div>
```

## Quando usar

### Use quando

- Um total merece ser lido de relance: inscritos, arrecadado, pendências.
- Poucos números abrem um painel de acompanhamento.

### Prefira outra peça quando

- São dados de um item só, como data e local: [Ficha de dados](definition.md).
- É quanto falta para chegar a um total: [Progresso](progress.md).
- São valores de várias linhas para comparar: [Tabela](table.md).
- É uma palavra sobre o estado de um item: [Selo](badge.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-stat` | Sim | O conjunto, em coluna |
| `sh-stat__value` | Sim | O número, em letra de largura fixa |
| `sh-stat__label` | Sim | O que o número conta |
| `sh-stat__delta` | Se houver variação | A variação, escrita em palavras |
| `sh-stat__delta-icon` | Se houver `sh-stat__delta` | A seta. O ícone é `subir`, e as classes `--down` e `--flat` o giram |
| `sh-stat__hint` | Não | Uma frase curta quando a leitura precisa de contexto |

O número não traz fundo próprio. Para pôr num campo, use um [Painel](panel.md), como no exemplo.

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| `sh-stat--kpi` | Número grande | Abertura de um painel |
| Sem classe | Número médio | Dentro de um bloco com outros conteúdos |
| `sh-stat--inline` | Número e nome na mesma linha, quebrando se não couber | Junto de um título ou no meio de uma área apertada |

| Classe | O que muda | Quando usar |
|---|---|---|
| Sem classe de direção | Seta para cima | O número subiu |
| `sh-stat__delta--down` | Seta para baixo | O número caiu |
| `sh-stat__delta--flat` | Seta para o lado | O número não mudou |
| `sh-stat__delta--positive` | Cor de sucesso | A mudança é boa |
| `sh-stat__delta--negative` | Cor de perigo | A mudança pede atenção |
| Sem as duas anteriores | Cor discreta | Nem boa nem ruim |

## Estados

O Número não tem estados. Enquanto o número não chega, use um [Esqueleto](skeleton.md). Quando muda com a página aberta, ponha `role="status"` na peça para o leitor de tela ouvir.

## No celular

A peça não muda. No exemplo, a grade `sh-grid--auto` põe um número por linha quando não há largura para dois.

## Acessibilidade

- O ícone da seta entra como decorativo. Quem usa leitor de tela recebe a frase, então ela precisa dizer se subiu ou caiu.
- A cor não é a única pista: há a seta e a frase.
- O leitor de tela lê na ordem do código: número, nome, variação e dica.
- Se o número muda com a página aberta, ponha `aria-live="polite"` no elemento em volta. A peça não faz isso sozinha.

## Regras

- **Sempre:** um nome que diga o que foi contado, com o período quando houver.
- **Sempre:** direção e sentido escolhidos separadamente. Pendência que cai é `--down` com `--positive`.
- **Nunca:** variação só com sinal e cor, como “+12”. Escreva “12 a mais nesta semana”.
- **Nunca:** cor escrita à mão no número.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-stat-value-size` | Tamanho do número | `var(--sh-font-size-2xl)`. Em `sh-stat--kpi`, `var(--sh-font-size-display-sm)`. Em `sh-stat--inline`, `var(--sh-font-size-lg)` |

A peça não tem atributo, evento nem script próprio.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-stat` `sh-stat--inline` `sh-stat--kpi` `sh-stat__delta` `sh-stat__delta--down` `sh-stat__delta--flat` `sh-stat__delta--negative` `sh-stat__delta--positive` `sh-stat__delta-icon` `sh-stat__hint` `sh-stat__label` `sh-stat__value`
