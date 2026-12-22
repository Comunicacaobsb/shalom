# Trilho (sh-rail)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra muitos atalhos ou eventos numa fila que corre para o lado, sem gastar a altura da tela.

Família: Bento e expressão. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/rail.html`.

## Exemplo para copiar

```html
<ul class="sh-reel sh-rail" aria-label="Atalhos">
  <li>
    <a class="sh-tile sh-tile--cool" href="/agenda">
      <i data-sh-icon="agenda" data-sh-icon-size="30" class="sh-tile__icon"></i>
      <h3 class="sh-tile__title">Agenda</h3>
      <p class="sh-tile__meta">3 nesta semana</p>
    </a>
  </li>
  <li>
    <a class="sh-tile sh-tile--warm" href="/lanchonete">
      <i data-sh-icon="lanchonete" data-sh-icon-size="30" class="sh-tile__icon"></i>
      <h3 class="sh-tile__title">Lanchonete</h3>
      <p class="sh-tile__meta">Aberta até 21h</p>
    </a>
  </li>
  <li>
    <a class="sh-tile sh-tile--quiet" href="/avisos">
      <i data-sh-icon="avisos" data-sh-icon-size="30" class="sh-tile__icon"></i>
      <h3 class="sh-tile__title">Avisos</h3>
      <p class="sh-tile__meta">2 novos</p>
    </a>
  </li>
  <li>
    <a class="sh-tile sh-tile--blush" href="/familias">
      <i data-sh-icon="familia" data-sh-icon-size="30" class="sh-tile__icon"></i>
      <h3 class="sh-tile__title">Famílias</h3>
      <p class="sh-tile__meta">Encontro no dia 10</p>
    </a>
  </li>
  <li>
    <a class="sh-tile sh-tile--cool" href="/livraria">
      <i data-sh-icon="livraria" data-sh-icon-size="30" class="sh-tile__icon"></i>
      <h3 class="sh-tile__title">Livraria</h3>
      <p class="sh-tile__meta">Chegou hoje</p>
    </a>
  </li>
  <li>
    <a class="sh-tile sh-tile--warm" href="/louvor">
      <i data-sh-icon="musica" data-sh-icon-size="30" class="sh-tile__icon"></i>
      <h3 class="sh-tile__title">Louvor</h3>
      <p class="sh-tile__meta">Sábado, 19h</p>
    </a>
  </li>
</ul>
```

## Quando usar

### Use quando

- Há muitos itens do mesmo tipo e ver todos não é obrigatório.
- A tela é pequena e a altura precisa render.

### Prefira outra peça quando

- São três ou menos, ou de assuntos com pesos diferentes: [Bento](bento.md).
- A pessoa precisa de setas e de saber a posição: [Carrossel](carousel.md).
- A pessoa precisa comparar ou achar um item: [Tabela com filtros](datatable.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-rail` | Sim | O trilho: a `<ul>`, com `aria-label` |
| `sh-reel` | Se for trilho: sempre | A rolagem para o lado. Vai na mesma `<ul>`, junto de `sh-rail` |
| `sh-tile` | Sim | O bloco, um por `<li>`. As partes e as cores são as do [Bento](bento.md) |
| `sh-tile__title` | Não | O nome do item |
| `sh-tile__meta` | Não | Um dado curto |
| `sh-tile__icon` | Não | O ícone do item |
| `sh-scene` | Não | A ilustração, no trilho largo |

## Variantes

| Classe | Bloco | Quando usar |
|---|---|---|
| Sem classe | 8.75rem de largura e pelo menos 7.5rem de altura | Atalhos, com ícone, nome e um dado |
| `sh-rail--wide` | Até 16.5rem ou 74% do trilho, e pelo menos 11rem de altura | Eventos, formações e novidades, com ilustração |

## Estados

O Trilho não tem estados. Ele corre com o dedo, com a roda do mouse e com o teclado. Quem tem foco e destino são os itens.

## No celular

- O trilho rola com o dedo e encaixa de leve no bloco mais próximo. O próximo aparece cortado na borda.
- Para os blocos saírem pela borda da tela, dê a `--sh-rail-bleed` o valor da margem da página. Dentro de `sh-page` isso já vem pronto abaixo de 64rem.

## Acessibilidade

- É uma lista com nome em `aria-label`, e o leitor de tela diz quantos itens há.
- Funciona sem JavaScript, com o dedo, o mouse e o teclado. Com Tab, o foco passa de bloco em bloco; carregue `shalom-ds-expressive.js` para o bloco focado rolar para dentro por inteiro.
- A barra de rolagem fica escondida. O bloco cortado na borda é o aviso de que há mais.
- Se os blocos não têm link nem botão, ponha `tabindex="0"` na `<ul>` para rolar com as setas.

## Regras

- **Sempre:** um trilho por assunto, com título em cima.
- **Sempre:** um link “Ver todos” quando existe a página com a lista completa.
- **Nunca:** avançar sozinho.
- **Nunca:** o que é urgente no fim do trilho.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-rail-item` | Largura de cada bloco | 8.75rem. No largo, `min(16.5rem, 74%)` |
| `--sh-rail-height` | Altura mínima do bloco | 7.5rem. No largo, 11rem |
| `--sh-rail-bleed` | Quanto o trilho sai pela margem | 0 |

No trilho largo, a largura e a altura vêm de `sh-rail--wide`. Para mudar, escreva o ajuste no `style` da própria `<ul>`.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-rail` `sh-rail--wide`
