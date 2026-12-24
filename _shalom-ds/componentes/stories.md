# Stories (sh-stories)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra o que é de hoje em bolinhas. A pessoa toca, vê uma sequência curta e passa no ritmo dela.

Família: Bento e expressão. Script: `/ds/v3/js/shalom-ds-expressive.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/stories.html`.

## Exemplo para copiar

```html
<ul class="sh-reel sh-stories" aria-label="Novidades da missão">
  <li>
    <button type="button" class="sh-stories__item" data-sh-story="#vigilia-07-01">
      <span class="sh-stories__ring" style="--sh-stories-bg: var(--sh-tile-deep)">
        <span class="sh-scene" aria-hidden="true">
          <img class="sh-scene__day" src="/ds/v3/assets/cenas/vigilia.webp" alt="" style="object-position: 50% 40%; scale: 1.1">
          <img class="sh-scene__night" src="/ds/v3/assets/cenas/vigilia-noite.webp" alt="" style="object-position: 50% 40%; scale: 1.1">
        </span>
      </span>
      <span class="sh-stories__name">Vigília</span>
    </button>
  </li>
  <li>
    <button type="button" class="sh-stories__item" data-sh-story="#retiro-07-01">
      <span class="sh-stories__ring" style="--sh-stories-bg: var(--sh-tile-cool)">
        <span class="sh-scene" aria-hidden="true">
          <img class="sh-scene__day" src="/ds/v3/assets/cenas/evento.webp" alt="" style="object-position: 52% 62%; scale: 2.6">
          <img class="sh-scene__night" src="/ds/v3/assets/cenas/evento-noite.webp" alt="" style="object-position: 52% 62%; scale: 2.6">
        </span>
      </span>
      <span class="sh-stories__name">Retiro</span>
    </button>
  </li>
  <li>
    <button type="button" class="sh-stories__item" data-sh-story="#celulas-07-01">
      <span class="sh-stories__ring" style="--sh-stories-bg: var(--sh-tile-warm)">
        <span class="sh-scene" aria-hidden="true">
          <img class="sh-scene__day" src="/ds/v3/assets/cenas/celula.webp" alt="" style="object-position: 44% 40%; scale: 1.7">
          <img class="sh-scene__night" src="/ds/v3/assets/cenas/celula-noite.webp" alt="" style="object-position: 44% 40%; scale: 1.7">
        </span>
      </span>
      <span class="sh-stories__name">Células</span>
    </button>
  </li>
</ul>

<dialog class="sh-story" id="vigilia-07-01" aria-label="Vigília de quinta">
  <div class="sh-story__track">
    <article class="sh-story__slide sh-tile--deep">
      <div class="sh-scene" data-sh-viva aria-hidden="true">
        <img class="sh-scene__day" src="/ds/v3/assets/cenas/vigilia.webp" alt="">
        <img class="sh-scene__night" src="/ds/v3/assets/cenas/vigilia-noite.webp" alt="">
      </div>
      <h2 class="sh-story__title">Quinta tem vigília</h2>
      <p class="sh-story__text">Das 22h às 5h, na capela. Falta alguém às 3h.</p>
    </article>
    <article class="sh-story__slide sh-tile--warm">
      <div class="sh-scene" data-sh-viva aria-hidden="true">
        <img class="sh-scene__day" src="/ds/v3/assets/cenas/lanchonete.webp" alt="">
        <img class="sh-scene__night" src="/ds/v3/assets/cenas/lanchonete-noite.webp" alt="">
      </div>
      <h2 class="sh-story__title">Café para quem fica</h2>
      <p class="sh-story__text">A lanchonete abre às 5h para o grupo.</p>
      <a class="sh-btn sh-btn--primary" href="/vigilia"><span class="sh-btn__label">Escolher minha hora</span></a>
    </article>
  </div>
</dialog>

<dialog class="sh-story" id="retiro-07-01" aria-label="Retiro de Carnaval">
  <div class="sh-story__track">
    <article class="sh-story__slide sh-tile--warm">
      <div class="sh-scene" data-sh-viva aria-hidden="true">
        <img class="sh-scene__day" src="/ds/v3/assets/cenas/evento.webp" alt="">
        <img class="sh-scene__night" src="/ds/v3/assets/cenas/evento-noite.webp" alt="">
      </div>
      <h2 class="sh-story__title">Retiro de Carnaval</h2>
      <p class="sh-story__text">De 6 a 9 de fevereiro. Restam 34 vagas.</p>
    </article>
  </div>
</dialog>

<dialog class="sh-story" id="celulas-07-01" aria-label="Células">
  <div class="sh-story__track">
    <article class="sh-story__slide sh-tile--cool">
      <div class="sh-scene" data-sh-viva aria-hidden="true">
        <img class="sh-scene__day" src="/ds/v3/assets/cenas/celula.webp" alt="">
        <img class="sh-scene__night" src="/ds/v3/assets/cenas/celula-noite.webp" alt="">
      </div>
      <h2 class="sh-story__title">Sua célula é hoje</h2>
      <p class="sh-story__text">Às 20h, na casa da Marta.</p>
    </article>
  </div>
</dialog>
```

## Quando usar

### Use quando

- A novidade vale por um dia ou uma semana.
- O conteúdo é de olhar: uma frase, uma cena, um convite.

### Prefira outra peça quando

- A pessoa vai procurar a informação depois: uma mensagem que fica na tela é o [Aviso](alert.md).
- São menos de três novidades: um bloco no [Bento](bento.md).
- É instrução, regra ou formulário: use uma página.

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-stories` | Sim | A fila de bolinhas: a `<ul>`, com `aria-label` |
| `sh-reel` | Se for a fila: sempre | A rolagem para o lado. Vai na mesma `<ul>` |
| `sh-stories__item` | Sim | O `<button>` de cada bolinha, um por `<li>` |
| `sh-stories__ring` | Sim | O anel com a imagem dentro |
| `sh-stories__name` | Sim | O nome embaixo, curto, numa linha só |
| `sh-story` | Se a bolinha abre o visor | O `<dialog>`, com `id` e `aria-label` |
| `sh-story__track` | Sim | A faixa que guarda os quadros |
| `sh-story__slide` | Sim | Um quadro. Leva a cor de um bloco |
| `sh-story__title` | Não | A frase do quadro |
| `sh-story__text` | Não | Um texto curto |
| `sh-story__actions` | Se há mais que um botão solto | Agrupa o que se toca no quadro |
| `sh-scene` | Não | A cena, na bolinha e no quadro |

O script cria o resto quando o visor abre: as barras (`sh-story__bars` e `sh-story__bar`), o voltar e o avançar (`sh-story__go`, com `sh-story__go--prev` e `sh-story__go--next`) e o fechar (`sh-story__close`). Não escreva essas partes.

## Variantes

| Quadro | Cor | Quando usar |
|---|---|---|
| `sh-tile--cool` ou sem classe | Azul | Informação |
| `sh-tile--warm` | Mel | Convite e acolhida |
| `sh-tile--quiet` | Neutro | Novidade comum |
| `sh-tile--blush` | Damasco | Pessoas e doação |
| `sh-tile--deep` com `data-sh-surface="deep"` | Noite | Oração |

Na bolinha, o fundo atrás da cena vem de `--sh-stories-bg`. Cabe uma foto num `<img>` direto no anel, ou um recorte de cena ajustado com `object-position` e `scale`.

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Nova | Padrão | Anel aceso |
| Vista | Automático ao abrir, ou `data-sh-seen` no botão | O anel apaga e o nome ganha “já visto” para o leitor de tela |
| Último quadro | Automático | O avançar passa a se chamar “Terminar” e fecha o visor |
| Primeiro quadro | Automático | O voltar fica desligado |

O visor lembra no aparelho o que já foi aberto, pelo `id`. Quando o conteúdo mudar, use um `id` novo, senão a bolinha continua apagada. Se você marcar `data-sh-seen` no HTML, escreva também o texto escondido, como no exemplo acima.

## No celular

- O visor ocupa a tela toda. A partir de 48rem vira um quadro de 25rem de largura no meio.
- O toque na lateral esquerda volta, e o resto do quadro avança. Arrastar também passa.
- A fila rola com o dedo. Para sair pela borda, use `--sh-rail-bleed` com a margem da página.

## Acessibilidade

- A bolinha tem nome visível e, depois de vista, o leitor de tela ouve “já visto”.
- O visor é um `<dialog>` aberto como janela: prende o foco, fecha com Esc e devolve o foco à bolinha.
- Ao abrir, o foco vai para o botão de fechar.
- As setas esquerda e direita passam os quadros, e o leitor de tela ouve a posição, como “2 de 2”.
- Com movimento reduzido, o visor abre e passa sem animação.
- Sem JavaScript o visor não abre. Se a bolinha precisa funcionar assim mesmo, use `<a href>` no lugar do botão, apontando para a página do assunto.

## Regras

- **Sempre:** quem passa o quadro é a pessoa.
- **Sempre:** de três a oito bolinhas, com até cinco quadros em cada.
- **Sempre:** o que está no story também existe em outro lugar da tela ou do Portal.
- **Sempre:** botão do quadro com a classe `sh-btn`, direto no quadro, ou dentro de `sh-story__actions`. O resto fica embaixo das áreas de voltar e avançar e não recebe o toque.
- **Nunca:** avançar por relógio.
- **Nunca:** mais de um botão por visor. Ele fica no último quadro.
- **Nunca:** contar quem viu.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-stories-size` | Tamanho da bolinha | 4rem |
| `--sh-stories-item` | Largura de cada item, com o nome | 4.75rem |
| `--sh-stories-bg` | Fundo dentro do anel | `var(--sh-tile-cool)` |
| `--sh-rail-bleed` | Quanto a fila sai pela margem | 0 |

| Atributo | Onde | O que faz |
|---|---|---|
| `data-sh-story="#id"` | Bolinha | Abre o visor com esse `id` |
| `data-sh-seen` | Bolinha | Marca como vista |

| Evento | Quando | Dados |
|---|---|---|
| `sh:story-change` | A pessoa muda de quadro. Sai do `<dialog>` | `index`, a partir de 0, e `total` |

Depois de inserir bolinhas por script, chame `ShalomExpressive.refresh(area)` para marcar as já vistas.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-stories` `sh-stories__item` `sh-stories__name` `sh-stories__ring` `sh-story` `sh-story__actions` `sh-story__bar` `sh-story__bars` `sh-story__close` `sh-story__go` `sh-story__go--next` `sh-story__go--prev` `sh-story__slide` `sh-story__text` `sh-story__title` `sh-story__track`
