# Entrada ao rolar (sh-reveal)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

O bloco chega de leve quando a pessoa rola até ele. Entra uma vez só. Sem o script ou com o pedido de menos movimento, o conteúdo aparece direto.

Família: Bento e expressão. Script: `/ds/v3/js/shalom-ds-extras.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/reveal.html`.

## Exemplo para copiar

```html
<div class="sh-grid">
  <article class="sh-card sh-reveal">
    <div class="sh-card__body">
      <p class="sh-card__eyebrow">Sexta, 20h</p>
      <h3 class="sh-card__title">Acolhida e louvor</h3>
      <p class="sh-card__text">Chegada, entrega das credenciais e a primeira oração juntos.</p>
    </div>
  </article>
  <article class="sh-card sh-reveal" style="--sh-reveal-delay: 80ms">
    <div class="sh-card__body">
      <p class="sh-card__eyebrow">Sábado, 9h</p>
      <h3 class="sh-card__title">Formação em grupos</h3>
      <p class="sh-card__text">A Ana Ribeiro conduz a partilha sobre a comunhão de bens.</p>
    </div>
  </article>
  <article class="sh-card sh-reveal" style="--sh-reveal-delay: 160ms">
    <div class="sh-card__body">
      <p class="sh-card__eyebrow">Sábado, 22h</p>
      <h3 class="sh-card__title">Vigília na capela</h3>
      <p class="sh-card__text">Cada célula escolhe uma hora para rezar.</p>
    </div>
  </article>
</div>
```

## Quando usar

### Use quando

- É uma página de leitura, como a de um retiro, com blocos abaixo da primeira tela.
- Poucos blocos merecem uma chegada suave.

### Prefira outra peça quando

- É uma tela de trabalho, com [Tabela](table.md) ou formulário: deixe tudo parado.
- O conteúdo ainda está sendo buscado: [Esqueleto](skeleton.md) ou [Carregando](loading.md).
- A pessoa escolhe o que abrir: [Sanfona](accordion.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-reveal` | Sim | Marca o bloco que entra quando aparece na tela |
| `data-sh-reveal` | Não | De onde o bloco vem. Sem o atributo, ou vazio, ele sobe |
| `shalom-ds-extras.js` | Sim | Observa a rolagem. Sem ele o bloco fica sempre visível |

## Variantes

| Atributo | Como entra | Quando usar |
|---|---|---|
| `data-sh-reveal="up"` | Sobe e aparece | O padrão |
| `data-sh-reveal="down"` | Desce e aparece | Algo que vem do alto, como um título |
| `data-sh-reveal="left"` | Aparece abrindo na largura, sem sair do lugar | Variar o ritmo sem criar rolagem lateral |
| `data-sh-reveal="right"` | Igual ao `left` na prática | O par do `left` |
| `data-sh-reveal="fade"` | Só aparece | Foto ou bloco grande |

### Grupo em sequência

`sh-stagger` vai na caixa de uma lista. Os filhos entram um depois do outro assim que são criados, sem esperar a rolagem e sem script. Serve para resultado de busca e cartões que acabaram de carregar. Do oitavo em diante entram juntos.

```html
<ul class="sh-stack sh-stagger" role="list">
  <li>Célula Santa Clara, terça às 20h</li>
  <li>Célula São José, quarta às 20h</li>
  <li>Célula Santa Teresinha, quinta às 19h30</li>
</ul>
```

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Esperando | Automático: o script põe `data-sh-reveal-armed` no `<html>` | O bloco fica invisível até aparecer na tela |
| Entrou | Automático: o script põe `data-sh-reveal-visible` no bloco quando um quinto dele aparece | Fica visível e não repete ao rolar de volta |
| Sem movimento | Pedido de menos movimento no aparelho | Tudo aparece direto, sem transição |
| Sem script | Script bloqueado ou navegador sem suporte | Tudo aparece direto |
| Conteúdo novo | Automático | O bloco inserido depois da carga também entra ao aparecer na tela |

## No celular

O comportamento é o mesmo. Com um bloco embaixo do outro, o atraso entre vizinhos faz a pessoa esperar: deixe `--sh-reveal-delay` curto. As direções `left` e `right` não empurram a página para o lado.

## Acessibilidade

- O pedido de menos movimento do aparelho já é respeitado.
- O efeito não muda a ordem de leitura nem o foco.
- Enquanto espera, o bloco está transparente, mas continua na página: o leitor de tela o alcança e o teclado também.
- Não ponha campo nem aviso urgente dentro de um bloco que entra ao rolar.

## Regras

- **Sempre:** carregue `shalom-ds-extras.js`. O que for inserido depois é observado sozinho.
- **Sempre:** numa peça que já se move no toque, como um bloco clicável, ponha `sh-reveal` numa caixa em volta.
- **Nunca:** na primeira tela inteira.
- **Nunca:** escreva `data-sh-reveal-armed` ou `data-sh-reveal-visible` no HTML.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-reveal-delay` | Espera antes de entrar | `0ms` |
| `--sh-reveal-duration` | Duração da entrada | `var(--sh-motion-expressive)` |
| `--sh-reveal-ease` | Curva da entrada | `var(--sh-motion-ease-enter)` |
| `--sh-reveal-offset` | Distância em `up` e `down` | `1.25rem` |
| `--sh-reveal-scale` | Largura inicial em `left` e `right`. Nunca acima de 1 | `0.94` |

| Atributo ou chamada | Onde | Para quê |
|---|---|---|
| `data-sh-reveal` | No bloco | `up`, `down`, `left`, `right` ou `fade` |
| `ShalomDSExtras.refresh(caixa)` | No seu script | Observar uma área. Raramente preciso: o que entra depois já é observado |

A peça não dispara eventos.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-reveal` `sh-stagger`
