# Estado vazio (sh-empty)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

O que aparece quando ainda não há nada para mostrar. Diz o que vai ficar ali e, quando existe, oferece o primeiro passo.

Família: Retorno e camadas. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/empty.html`.

## Exemplo para copiar

```html
<div class="sh-empty">
  <i data-sh-brand="pomba" class="sh-dove sh-dove--empty sh-empty__illustration" aria-hidden="true"></i>
  <p class="sh-empty__title">Nenhuma inscrição no retiro</p>
  <p class="sh-empty__text">Quando alguém se inscrever, o nome aparece aqui.</p>
  <div class="sh-empty__action">
    <button type="button" class="sh-btn sh-btn--primary"><i data-sh-icon="mais" class="sh-btn__icon"></i><span class="sh-btn__label">Inscrever pessoa</span></button>
  </div>
</div>
```

## Quando usar

### Use quando

- Uma lista, um painel ou uma página ainda não tem nada.
- A busca ou o filtro não encontrou resultado.

### Prefira outra peça quando

- Algo falhou ao carregar: [Estado de erro](error-state.md).
- O conteúdo ainda está chegando: [Esqueleto](skeleton.md) ou [Carregando](loading.md).
- É um recado acima de um conteúdo que existe: [Aviso](alert.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-empty` | Sim | Centraliza o conjunto numa coluna estreita |
| `sh-empty__title` | Sim | O que está vazio, em poucas palavras |
| `sh-empty__text` | Se o título não diz o próximo passo | O que vai aparecer ali, ou o que fazer |
| `sh-empty__illustration` | Não | O desenho: a pomba, uma cena ou um ícone |
| `sh-empty__action` | Se há o que fazer | O botão que tira do vazio |

## Variantes

```html
<div class="sh-empty">
  <div class="sh-scene sh-scene--whole sh-empty__illustration" data-sh-viva aria-hidden="true" style="inline-size: 12rem; block-size: 9rem">
    <img class="sh-scene__day" src="/ds/v3/assets/cenas/vazio.webp" alt="">
    <img class="sh-scene__night" src="/ds/v3/assets/cenas/vazio-noite.webp" alt="">
  </div>
  <p class="sh-empty__title">Nenhum livro separado</p>
  <p class="sh-empty__text">Os livros que você reservar na livraria ficam nesta lista.</p>
  <div class="sh-empty__action">
    <button type="button" class="sh-btn"><span class="sh-btn__label">Ver os livros</span></button>
  </div>
</div>
```

```html
<div class="sh-empty sh-empty--compact">
  <i data-sh-icon="pessoas" class="sh-empty__illustration"></i>
  <p class="sh-empty__title">Nenhuma presença marcada</p>
  <p class="sh-empty__text">A lista da célula se enche conforme as pessoas chegam.</p>
</div>
```

| Classe ou desenho | O que muda | Quando usar |
|---|---|---|
| `sh-empty` | Respiro grande | Página ou seção principal |
| `sh-empty--compact` | Menos respiro; ícone menor | Cartão, painel ou coluna lateral |
| `sh-dove sh-dove--empty` com `data-sh-brand="pomba"` | A pomba | O desenho padrão |
| `sh-scene` com a cena `vazio` | Ilustração de dia e de noite | Página com espaço sobrando |
| `data-sh-icon` | Um ícone do assunto | Espaço pequeno, onde a pomba pesa |

## Estados

```html
<div role="status">
  <div class="sh-empty">
    <i data-sh-icon="buscar" data-sh-icon-size="56" class="sh-empty__illustration"></i>
    <p class="sh-empty__title">Ninguém com esse nome</p>
    <p class="sh-empty__text">Confira a escrita ou procure pelo sobrenome.</p>
    <div class="sh-empty__action">
      <button type="button" class="sh-btn"><span class="sh-btn__label">Limpar a busca</span></button>
    </div>
  </div>
</div>
```

| Situação | Como montar | O que a pessoa vê |
|---|---|---|
| Há o que fazer | Com `sh-empty__action` | Título, texto e botão |
| Só resta esperar | Sem `sh-empty__action` | Título e texto que dizem quando aparece |
| Ficou vazio depois de uma busca ou filtro | Dentro de um contêiner com `role="status"` que já estava na página | O leitor de tela anuncia o resultado |

## No celular

A peça ocupa a largura da tela, continua centralizada e os botões passam para a linha de baixo quando não cabem.

## Acessibilidade

- Título e texto precisam dizer tudo. O desenho fica fora do leitor de tela.
- Na pomba e na cena, escreva `aria-hidden="true"`. O ícone já entra escondido.
- Vazio que já está na página desde o começo não precisa de `role`. O que surge depois de uma busca ou filtro precisa.

## Regras

- **Sempre:** diga o que vai aparecer ali ou o que fazer.
- **Sempre:** no botão, verbo e objeto, como “Inscrever pessoa”.
- **Nunca:** botão quando não há nada que a pessoa possa fazer.
- **Nunca:** texto de erro aqui. Falha é [Estado de erro](error-state.md).

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-feedback-state-padding` | Respiro em cima e embaixo | `var(--sh-space-10)`; `var(--sh-space-6)` no compacto |
| `--sh-feedback-illustration-size` | Tamanho do ícone usado como desenho. Não muda a pomba nem a cena | `3.5rem`; `var(--sh-icon-size-xl)` no compacto |

O tamanho da pomba vem da classe `sh-dove--empty`. A peça não tem atributos nem eventos próprios.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-empty` `sh-empty--compact` `sh-empty__action` `sh-empty__illustration` `sh-empty__text` `sh-empty__title`
