# Mapa (sh-map)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra onde fica um lugar. O endereço vem escrito e o mapa de outro site só carrega quando a pessoa pede.

Família: Conteúdo. Script: `/ds/v3/js/shalom-ds-integrations.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/map.html`.

## Exemplo para copiar

```html
<div class="sh-map" data-sh-map style="--sh-map-ratio: 4 / 3">
  <p><strong>Casa de Retiros Santa Clara</strong><br>Chácara 12, Brasília, DF</p>
  <div class="sh-map__frame sh-frame">
    <div class="sh-map__placeholder">
      <strong>Mapa ainda não carregado</strong>
      <span>Ele vem do OpenStreetMap.</span>
      <button type="button" class="sh-btn" data-sh-integration-activate><span class="sh-btn__label">Carregar mapa</span></button>
    </div>
    <iframe data-src='https://www.openstreetmap.org/export/embed.html?bbox=-47.92%2C-15.82%2C-47.86%2C-15.76&amp;layer=mapnik' title="Mapa da região da Casa de Retiros Santa Clara" loading="lazy"></iframe>
  </div>
  <p class="sh-map__notice">Ao carregar, o seu aparelho se conecta ao OpenStreetMap. <a href="https://www.openstreetmap.org/#map=14/-15.79/-47.89" target="_blank" rel="noreferrer">Abrir o mapa em outra aba</a></p>
  <p class="sh-map__status" role="status" aria-live="polite"></p>
</div>
```

## Quando usar

### Use quando

- A pessoa precisa saber como chegar a um retiro, uma vigília ou um centro.
- A página é pública e o mapa só deve carregar se a pessoa quiser.

### Prefira outra peça quando

- O conteúdo é vídeo ou formulário de outro site: [Conteúdo externo](embed.md).
- Basta o endereço, ao lado de data e valor: [Ficha de dados](definition.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| Endereço escrito | Sim | Quem não carrega o mapa continua sabendo onde é |
| `sh-map` | Sim | O bloco. Leva o atributo `data-sh-map` |
| `sh-map__frame` | Sim | A moldura, com proporção e altura mínima |
| `iframe` com `title` | Sim | O mapa. O endereço fica em `data-src` até o toque, e o `title` dá o nome |
| `sh-map__placeholder` | Se espera o toque | Diz o que vai carregar. O primeiro filho sai em destaque |
| Botão de carregar | Se espera o toque | Leva o atributo `data-sh-integration-activate` |
| `sh-map__notice` | Sim | Avisa de qual site vem e traz o link para abrir fora |
| `sh-map__status` | Se espera o toque | Onde o script escreve que carregou ou que falhou. Use `role="status"` |
| `sh-frame` | Não | Moldura comum do sistema, no mesmo elemento da moldura |

## Variantes

| Variante | Como montar | Quando usar |
|---|---|---|
| Espera o toque | `data-src` no `iframe`, com aviso e botão | O padrão. Nada vai ao outro site antes do toque |
| Já autorizado | `src` no `iframe`, sem aviso de espera nem botão | Só quando a pessoa já autorizou em outro passo. `title`, `loading="lazy"` e o aviso de origem continuam |

Para outra proporção, use `--sh-map-ratio` no bloco, por exemplo `style="--sh-map-ratio: 3 / 2"`. As variantes de `sh-frame` não mudam a proporção aqui.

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

- O `title` do `iframe` é o nome que o leitor de tela anuncia. Diga o que é: “Mapa da região da Casa de Retiros”.
- O status com `role="status"` anuncia o carregamento e o erro.
- O botão é um botão de verdade: funciona com Tab, Enter e Espaço.
- O link do aviso precisa dizer para onde leva.
- Com movimento reduzido, a troca acontece sem animação.
- Ao carregar, o foco que estava no aviso passa para o quadro.

## Regras

- **Sempre:**`title` no `iframe`.
- **Sempre:** um link para abrir fora, dentro do aviso.
- **Sempre:** o endereço escrito fora do mapa.
- **Nunca:**`src` no `iframe` antes de a pessoa autorizar.
- **Nunca:** o mapa como única forma de informar o lugar.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-map-ratio` | Proporção da moldura | `16 / 9` |

| Atributo | Onde | O que faz |
|---|---|---|
| `data-sh-map` | Bloco | Marca o bloco para o script |
| `data-src` | `iframe` | Endereço carregado só depois do toque |
| `title` | `iframe` | Nome do conteúdo. Sem ele o script não carrega |
| `data-sh-integration-activate` | Botão | Carrega o conteúdo do bloco |
| `data-sh-integration-active` | Bloco | O script põe depois de carregar |

O script não dispara evento próprio. `ShalomDSIntegrations.activate(bloco)` devolve `true` quando carrega e `false` quando não carrega.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-map` `sh-map__frame` `sh-map__notice` `sh-map__placeholder` `sh-map__status`
