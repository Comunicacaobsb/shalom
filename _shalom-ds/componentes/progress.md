# Progresso (sh-progress)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra quanto já foi feito, em barra, anel ou etapas, sempre com o número escrito.

Família: Dados. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/progress.html`.

## Exemplo para copiar

```html
<div class="sh-stack">
  <p class="sh-label" id="vagas-retiro">Vagas do retiro de jovens</p>
  <div class="sh-progress" role="progressbar" aria-labelledby="vagas-retiro" aria-valuemin="0" aria-valuemax="100" aria-valuenow="89" aria-valuetext="142 de 160 vagas preenchidas" style="--sh-progress-value: 89%">
    <div class="sh-progress__track"><div class="sh-progress__fill"></div></div>
    <p class="sh-progress__label">142 de 160 vagas preenchidas</p>
  </div>
</div>
```

## Quando usar

### Use quando

- Dá para medir quanto já foi feito: vagas, meta de arrecadação, arquivo enviado.
- Há um número de partes conhecido e a pessoa já passou por algumas.

### Prefira outra peça quando

- Não dá para medir e a espera é num botão ou numa linha: [Indicador de carga](spinner.md).
- Não dá para medir e a área é grande: [Carregando](loading.md).
- A pessoa preenche um formulário em etapas e navega entre elas: [Etapas](stepper.md).
- Em que hora há mais gente: [Mapa de ocupação](heat.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-progress` | Sim | O bloco. Leva `role="progressbar"`, o nome e os valores |
| `sh-progress__track` | Sim | O trilho |
| `sh-progress__fill` | Se não for `sh-progress--steps` | A parte preenchida |
| `sh-progress__step` | Se for `sh-progress--steps` | Uma etapa |
| `sh-progress__label` | Sim | O valor escrito |

O nome do que se mede fica fora, num texto ligado por `aria-labelledby`. O `sh-progress__label` diz o valor.

## Variantes

```html
<div class="sh-stack">
  <p class="sh-label" id="meta-comunhao">Meta da comunhão de bens</p>
  <div class="sh-progress sh-progress--ring" role="progressbar" aria-labelledby="meta-comunhao" aria-valuemin="0" aria-valuemax="100" aria-valuenow="68" style="--sh-progress-value: 68%; --sh-progress-ring-hole: var(--sh-surface-page)">
    <div class="sh-progress__track"></div>
    <div class="sh-progress__fill"></div>
    <p class="sh-progress__label">68%</p>
  </div>
</div>
```

```html
<div class="sh-stack">
  <p class="sh-label" id="caminho-formacao">Encontros do caminho de formação</p>
  <div class="sh-progress sh-progress--steps" role="progressbar" aria-labelledby="caminho-formacao" aria-valuemin="0" aria-valuemax="5" aria-valuenow="2" aria-valuetext="Encontro 3 de 5, com 2 concluídos">
    <div class="sh-progress__track">
      <span class="sh-progress__step" data-state="done"></span>
      <span class="sh-progress__step" data-state="done"></span>
      <span class="sh-progress__step" data-state="current"></span>
      <span class="sh-progress__step"></span>
      <span class="sh-progress__step"></span>
    </div>
    <p class="sh-progress__label">Encontro 3 de 5</p>
  </div>
</div>
```

| Classe | Como é | Quando usar |
|---|---|---|
| Sem variante | Barra | O uso comum |
| `sh-progress--sm` | Barra fina | Dentro de cartão ou linha de lista |
| `sh-progress--lg` | Barra grossa | Meta em destaque na página |
| `sh-progress--ring` | Anel com o número no meio | Um número só, em destaque |
| `sh-progress--steps` | Um traço por parte | Poucas partes, contadas uma a uma |

## Estados

```html
<div class="sh-stack">
  <p class="sh-label" id="envio-ficha">Envio da ficha de inscrição</p>
  <div class="sh-progress" role="progressbar" aria-labelledby="envio-ficha" data-state="indeterminate">
    <div class="sh-progress__track"><div class="sh-progress__fill"></div></div>
    <p class="sh-progress__label">Enviando a ficha</p>
  </div>
</div>
```

| Estado | Como ligar | O que acontece |
|---|---|---|
| Com medida | `aria-valuenow` e `--sh-progress-value` | Preenche até o valor. A mudança na barra é imediata |
| Sem medida | `data-state="indeterminate"` e nenhum `aria-valuenow` | Na barra, um trecho corre pelo trilho; no anel, um arco gira. Com movimento reduzido, os dois ficam listrados e parados |
| Etapa feita | `data-state="done"` em `sh-progress__step` | Cor cheia |
| Etapa atual | `data-state="current"` em `sh-progress__step` | Mesma cor, mais clara |
| Etapa que falta | `sh-progress__step` sem atributo | Cor do trilho |

## No celular

- A barra ocupa a largura de onde está.
- O anel mantém o tamanho.
- As etapas dividem a largura em partes iguais.

## Acessibilidade

- `role="progressbar"` vai no `sh-progress`, com `aria-valuemin` e `aria-valuemax` quando há medida.
- O nome vem de `aria-labelledby` ou `aria-label`. Não aponte o nome para o `sh-progress__label`, que é o valor.
- Use `aria-valuetext` quando o número sozinho não diz tudo, como "142 de 160 vagas".
- Sem medida, não escreva `aria-valuenow`. Zero seria lido como 0% feito.
- O leitor de tela não anuncia a mudança sozinho. Quando terminar, avise com um texto numa região `aria-live` ou com um [Aviso passageiro](toast.md).

## Regras

- **Sempre:** o valor escrito em `sh-progress__label`.
- **Sempre:** o mesmo número em `aria-valuenow`, em `--sh-progress-value` e no texto.
- **Nunca:**`aria-valuenow="0"` numa espera sem medida.
- **Nunca:** barra parada num valor inventado para parecer que anda.
- **Nunca:** só a cor para dizer que terminou. Escreva.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-progress-value` | Quanto está preenchido, em porcentagem. Vai no `sh-progress` | `0%` |
| `--sh-progress-thickness` | Espessura da barra e das etapas | `0.625rem`; `0.375rem` no fino e `1rem` no grosso |
| `--sh-progress-track` | Cor do trilho | `var(--sh-surface-sunken)` |
| `--sh-progress-fill` | Cor do preenchimento | `var(--sh-action-primary-bg)` |
| `--sh-progress-ring-size` | Largura e altura do anel | `6rem` |
| `--sh-progress-ring-thickness` | Espessura do anel | `0.7rem` |
| `--sh-progress-ring-hole` | Cor do meio do anel. Iguale ao fundo onde o anel está | `var(--sh-surface-default)` |

| Atributo | Onde vai | Para quê |
|---|---|---|
| `data-state="indeterminate"` | `sh-progress` | Espera sem medida |
| `data-state` | `sh-progress__step` | `done` ou `current` |

A peça não tem script nem eventos. A aplicação atualiza `aria-valuenow`, `--sh-progress-value` e o texto.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-progress` `sh-progress--lg` `sh-progress--ring` `sh-progress--sm` `sh-progress--steps` `sh-progress__fill` `sh-progress__label` `sh-progress__step` `sh-progress__track`
