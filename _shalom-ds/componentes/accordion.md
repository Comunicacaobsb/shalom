# Sanfona (sh-accordion)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Pergunta e resposta que abre e fecha. A pessoa lê só o que precisa. Funciona sem JavaScript.

Família: Conteúdo. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/accordion.html`.

## Exemplo para copiar

```html
<div class="sh-accordion">
  <details class="sh-accordion__item" open>
    <summary class="sh-accordion__trigger">
      <span>O que levar para o retiro?</span>
      <i data-sh-icon="descer"></i>
    </summary>
    <div class="sh-accordion__panel">
      <p class="sh-body-sm">Roupa de cama, toalha, Bíblia e uma garrafa de água.</p>
    </div>
  </details>
  <details class="sh-accordion__item">
    <summary class="sh-accordion__trigger">
      <span>Posso levar meu filho?</span>
      <i data-sh-icon="descer"></i>
    </summary>
    <div class="sh-accordion__panel">
      <p class="sh-body-sm">O retiro é para adultos. Para as crianças há um encontro próprio.</p>
    </div>
  </details>
  <details class="sh-accordion__item">
    <summary class="sh-accordion__trigger">
      <span>Como pago a inscrição?</span>
      <i data-sh-icon="descer"></i>
    </summary>
    <div class="sh-accordion__panel">
      <p class="sh-body-sm">Por PIX ou cartão, na própria página de inscrição.</p>
    </div>
  </details>
</div>
```

## Quando usar

### Use quando

- São perguntas frequentes de um retiro, de um evento ou de um serviço.
- Há vários assuntos curtos e a pessoa procura um ou dois.

### Prefira outra peça quando

- São partes do mesmo assunto, vistas uma de cada vez: [Abas](tabs.md).
- Todo mundo precisa ler tudo: [Texto corrido](prose.md).
- São dados curtos, como data e local: [Ficha de dados](definition.md).
- São ações sobre um item: [Menu](menu.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-accordion` | Sim | Empilha os itens |
| `sh-accordion__item` | Sim | Um `<details>` por pergunta |
| `sh-accordion__trigger` | Sim | O `<summary>`, primeiro filho do item. É nele que se toca |
| `sh-accordion__panel` | Sim | A resposta |
| `<i data-sh-icon="descer">` | Se o item não tiver outro sinal de que abre | A seta. A peça esconde o marcador do navegador, então ponha sempre. Ela vira quando o item abre |

## Variantes

| Classe ou atributo | O que muda | Quando usar |
|---|---|---|
| Sem classe | Uma linha fina entre os itens | O uso comum, dentro de uma página ou de um painel |
| `sh-accordion--boxed` | Cada item num campo de cor, sem contorno, separado dos outros por espaço | Poucas perguntas com respostas longas |
| `sh-accordion--flush` | Linha fina só entre os itens, como sem classe | Lista densa de assuntos, como ajustes |
| `name` igual em todos os `<details>` | Abrir um fecha os outros | Respostas longas em que só uma importa por vez |

```html
<div class="sh-accordion">
  <details class="sh-accordion__item" name="encontros" open>
    <summary class="sh-accordion__trigger">
      <span>Vigília</span>
      <i data-sh-icon="descer"></i>
    </summary>
    <div class="sh-accordion__panel">
      <p class="sh-body-sm">Na sexta à noite, na capela.</p>
    </div>
  </details>
  <details class="sh-accordion__item" name="encontros">
    <summary class="sh-accordion__trigger">
      <span>Formação</span>
      <i data-sh-icon="descer"></i>
    </summary>
    <div class="sh-accordion__panel">
      <p class="sh-body-sm">No sábado de manhã, no salão.</p>
    </div>
  </details>
</div>
```

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Fechado | Sem `open` | Só a pergunta aparece |
| Aberto | `open` no `<details>` | A resposta aparece e a seta vira. A altura abre com movimento nos navegadores que permitem; nos outros, abre direto |
| Cursor em cima | Automático, em aparelho com cursor | A pergunta ganha a cor da marca |
| Foco | Automático, pelo teclado | Anel de foco na pergunta |

## No celular

Nada muda de forma. A pergunta quebra em mais linhas e a seta fica à direita. A linha inteira responde ao toque.

## Acessibilidade

- `<details>` e `<summary>` já dizem ao leitor de tela se o item está aberto. Não ponha `aria-expanded`.
- No teclado, Tab chega à pergunta, e Enter ou espaço abre e fecha.
- A pergunta inteira é a área de toque, com pelo menos 44 de altura.
- O texto da resposta está na página desde o começo, então pode aparecer na busca do navegador.
- Quem pede menos movimento no aparelho vê o item abrir direto.

## Regras

- **Sempre:**`<details>` e `<summary>`. Nunca refaça com `<div>` e script.
- **Sempre:** a pergunta curta e clara, que se entenda fechada.
- **Nunca:** botão ou link dentro do `<summary>`. Ponha na resposta.
- **Nunca:** aviso importante escondido num item fechado. Use o [Aviso](alert.md).
- **Nunca:** resposta que só chega depois do clique. Ela some da busca e falha sem internet.

## Referência

| Atributo | Onde | Para quê |
|---|---|---|
| `open` | No `<details>` | O item já começa aberto |
| `name` | No `<details>` | Itens com o mesmo valor abrem um por vez |

| Evento | Quando | Detalhe |
|---|---|---|
| `sh:accordion-toggle` | Depois que um item abriu ou fechou. Precisa de `/ds/v3/js/shalom-ds-navigation.js` | `detail.open` |

A peça não tem ajustes `--sh-accordion-*`. O tempo da abertura vem de `--sh-motion-state`.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-accordion` `sh-accordion--boxed` `sh-accordion--flush` `sh-accordion__item` `sh-accordion__panel` `sh-accordion__trigger`
