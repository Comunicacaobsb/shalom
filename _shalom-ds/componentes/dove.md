# Pomba (sh-dove)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

A pomba da Comunidade, em uma cor só. Marca a origem, divide seções, decora e acompanha a tela vazia ou a espera. Não substitui o logotipo.

Família: Conteúdo. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/dove.html`.

## Exemplo para copiar

```html
<p class="sh-body-sm">
  <i data-sh-brand="pomba" class="sh-dove sh-dove--seal" aria-hidden="true"></i>
  Comunidade Católica Shalom · Retiro da célula São José
</p>
```

## Quando usar

### Use quando

- Marcar que a tela ou o texto é da Comunidade.
- Separar duas partes grandes de uma página.
- Decorar o canto de um bloco sem texto corrido.
- Acompanhar uma tela vazia ou uma espera.

### Prefira outra peça quando

- É a assinatura da marca, com o nome: [Logotipo](logo.md).
- O vazio pede desenho de cena, título e ação: [Estado vazio](empty.md).
- A espera é pequena, dentro de botão ou linha: [Indicador de carga](spinner.md).
- Basta separar assuntos: [Divisor](divider.md).
- A figura indica uma ação ou um lugar: [Ícone](icon.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-dove` | Sim | Dá o tamanho e a cor da pomba |
| Desenho oficial | Sim | Entra pelo atributo `data-sh-brand="pomba"` |
| `aria-hidden="true"` | Sim | A pomba é desenho, o leitor de tela pula |
| `sh-divider sh-divider--dove` | Se divide seções | As duas linhas em volta da pomba |
| Frase e ação | Se for tela vazia | Dizem o que falta e o que fazer |
| Texto de espera em `role="status"` | Se for carregamento | Avisa o que está carregando |

## Variantes

São cinco usos. Fora desta lista, a pomba não aparece.

```html
<p>Sexta à noite: acolhida e jantar.</p>
<div class="sh-divider sh-divider--dove" role="separator" aria-hidden="true">
  <i data-sh-brand="pomba" class="sh-dove sh-dove--divider" aria-hidden="true"></i>
</div>
<p>Sábado: Adoração, formação e partilha.</p>
```

```html
<div style="position: relative; overflow: hidden; min-block-size: 14rem">
  <i data-sh-brand="pomba" class="sh-dove sh-dove--watermark" aria-hidden="true" style="--sh-dove-inset-block: 0"></i>
  <p class="sh-title-sm">Retiro de casais</p>
</div>
```

| Classe | Tamanho | Cor | Quando usar |
|---|---|---|---|
| `sh-dove--seal` | 16px | A da pomba | Selo de origem ao lado do nome. Um por página |
| `sh-dove--divider` | 20px | A da pomba | Dentro de `sh-divider--dove`. Um por página, nunca entre dois parágrafos do mesmo assunto |
| `sh-dove--empty` | 64px | Texto discreto | Tela vazia, sempre com frase e ação |
| `sh-dove--loading` | O da classe que acompanha | A da classe que acompanha | Espera. Respira em opacidade e escala |
| `sh-dove--watermark` | 18rem | A da marca d’água, bem fraca | Canto de um bloco com `position: relative` e `overflow: hidden` |
| Sem modificador | 24px | A da pomba | Só se nenhum dos cinco usos pedir outro tamanho |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Parada | Padrão | Sem movimento |
| Respirando | `sh-dove--loading` | Opacidade e escala sobem e descem, sem girar |
| Movimento reduzido | Preferência do aparelho | Fica parada e opaca |

## Acessibilidade

- O script marca o desenho como decorativo. Ponha `aria-hidden="true"` também no `<i>`.
- A pomba nunca é o único jeito de dar uma informação: escreva a frase ao lado.
- A respiração não é anunciada. Ponha o texto da espera num bloco com `role="status"`.
- A marca d’água tem contraste medido de 1,08 para 1 no tema base claro, sobre o fundo rebaixado. É decoração.

## Regras

- **Sempre:** o desenho oficial, por `data-sh-brand="pomba"`.
- **Sempre:** a marca d’água longe do texto corrido.
- **Nunca:** girar, espelhar, inclinar ou redesenhar a pomba.
- **Nunca:** pomba como ícone: nem botão, nem aba, nem ação.
- **Nunca:** menor que 16px, nem repetida como estampa de fundo.
- **Nunca:** dentro de outra letra que não o O do logotipo oficial.
- **Nunca:** cor escrita à mão. Ela já vem com a cor do tema.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-dove-size` | Largura e altura da caixa, com mínimo de 16px | `var(--sh-icon-size-lg)` |
| `--sh-dove-fill` | Cor, sempre por token | `var(--sh-dove-ink)` |
| `--sh-dove-watermark-size` | Lado da marca d’água | `18rem` |
| `--sh-dove-inset-block` | Distância do topo na marca d’água | `auto` |
| `--sh-dove-inset-inline` | Distância do fim da linha na marca d’água | `calc(var(--sh-space-8) * -1)` |

A força e a cor da marca d’água vêm de `--sh-dove-opacity` e `--sh-dove-watermark`, que cada tema e o escuro ajustam sozinhos.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-dove` `sh-dove--divider` `sh-dove--empty` `sh-dove--loading` `sh-dove--seal` `sh-dove--watermark`
