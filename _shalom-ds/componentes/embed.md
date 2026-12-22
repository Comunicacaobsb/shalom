# Conteúdo externo (sh-embed)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra um vídeo ou formulário de outro site. Ele só carrega quando a pessoa pede, e há sempre um link para abrir fora.

Família: Conteúdo. Script: `/ds/v3/js/shalom-ds-integrations.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/embed.html`.

## Exemplo para copiar

```html
<div class="sh-embed" data-sh-embed style="--sh-embed-ratio: 4 / 3">
  <div class="sh-embed__frame sh-frame">
    <div class="sh-embed__placeholder">
      <strong>Vídeo do retiro de jovens</strong>
      <span>O vídeo vem do YouTube.</span>
      <button type="button" class="sh-btn" data-sh-integration-activate><span class="sh-btn__label">Carregar vídeo</span></button>
    </div>
    <iframe data-src='https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ' title="Vídeo do retiro de jovens" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
  </div>
  <p class="sh-embed__notice">Ao carregar, o seu aparelho se conecta ao YouTube, que segue as regras dele. <a href="https://www.youtube.com/watch?v=aqz-KE-bpKQ" target="_blank" rel="noreferrer">Abrir no YouTube</a></p>
  <p class="sh-embed__status" role="status" aria-live="polite"></p>
</div>
```

## Quando usar

### Use quando

- Mostrar um vídeo, um formulário ou um quadro de outro site dentro da página.
- A página não deve falar com o outro site antes de a pessoa pedir.

### Prefira outra peça quando

- O conteúdo é um lugar no mapa: [Mapa](map.md).
- A foto ou o vídeo é da própria missão: [Foto e vídeo](media.md).
- O formulário é do próprio sistema: [Campo](field.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-embed` | Sim | O bloco. Leva o atributo `data-sh-embed` |
| `sh-embed__frame` | Sim | A moldura, com proporção e altura mínima |
| `iframe` com `title` | Sim | O conteúdo. O endereço fica em `data-src` até o toque, e o `title` dá o nome |
| `sh-embed__placeholder` | Se espera o toque | Diz o que vai carregar. O primeiro filho sai em destaque |
| Botão de carregar | Se espera o toque | Leva o atributo `data-sh-integration-activate` |
| `sh-embed__notice` | Sim | Avisa de qual site vem e traz o link para abrir fora |
| `sh-embed__status` | Se espera o toque | Onde o script escreve que carregou ou que falhou. Use `role="status"` |
| `sh-frame` | Não | Moldura comum do sistema, no mesmo elemento da moldura |

## Variantes

| Variante | Como montar | Quando usar |
|---|---|---|
| Espera o toque | `data-src` no `iframe`, com aviso e botão | O padrão. Nada vai ao outro site antes do toque |
| Já autorizado | `src` no `iframe`, sem aviso de espera nem botão | Só quando a pessoa já autorizou em outro passo. `title`, `loading="lazy"` e o aviso de origem continuam |

Para outra proporção, use `--sh-embed-ratio` no bloco, por exemplo `style="--sh-embed-ratio: 3 / 2"`. As variantes de `sh-frame` não mudam a proporção aqui.

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Esperando | Padrão, com `data-src` | Aparecem o aviso de espera e o botão |
| Carregado | Toque no botão, ou `ShalomDSIntegrations.activate(bloco)` | O `iframe` recebe o `src`, o aviso de espera some, o bloco ganha `data-sh-integration-active` e `data-state="active"`, e o status diz “Conteúdo externo ativado.” |
| Sem `iframe` com `data-src` | Erro de montagem | O status diz “Este conteúdo externo não está disponível.”, em cor de erro |
| Sem `title` ou com `data-src` vazio | Erro de montagem | O status diz “Não foi possível ativar este conteúdo externo.”, em cor de erro |
| Sem JavaScript | Automático | O botão não carrega nada. O link do aviso continua abrindo fora |

## No celular

A moldura tem no mínimo 14rem de altura. O exemplo usa a proporção 4 por 3, que cabe num celular de 390 de largura.

## Acessibilidade

- O `title` do `iframe` é o nome que o leitor de tela anuncia. Diga o que é: “Vídeo do retiro de jovens”.
- O status com `role="status"` anuncia o carregamento e o erro.
- O botão é um botão de verdade: funciona com Tab, Enter e Espaço.
- O link do aviso precisa dizer para onde leva.
- Com movimento reduzido, a troca acontece sem animação.
- Ao carregar, o foco que estava no aviso passa para o quadro.

## Regras

- **Sempre:**`title` no `iframe`.
- **Sempre:** um link para abrir fora, dentro do aviso.
- **Sempre:** o nome do outro site no aviso.
- **Nunca:**`src` no `iframe` antes de a pessoa autorizar.
- **Nunca:** vídeo que começa sozinho.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-embed-ratio` | Proporção da moldura | `16 / 9` |

| Atributo | Onde | O que faz |
|---|---|---|
| `data-sh-embed` | Bloco | Marca o bloco para o script |
| `data-src` | `iframe` | Endereço carregado só depois do toque |
| `title` | `iframe` | Nome do conteúdo. Sem ele o script não carrega |
| `data-sh-integration-activate` | Botão | Carrega o conteúdo do bloco |
| `data-sh-integration-active` | Bloco | O script põe depois de carregar |

O script não dispara evento próprio. `ShalomDSIntegrations.activate(bloco)` devolve `true` quando carrega e `false` quando não carrega.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-embed` `sh-embed__frame` `sh-embed__notice` `sh-embed__placeholder` `sh-embed__status`
