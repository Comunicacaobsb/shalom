# Botão flutuante (sh-fab)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Deixa a ação principal sempre à mão no canto da tela, mesmo com a página rolando. Uma por tela, só com o ícone e com um nome para quem usa leitor de tela.

Família: Ações. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/fab.html`.

## Exemplo para copiar

```html
<a class="sh-fab sh-fab--whatsapp" href="https://wa.me/5561900000000" target="_blank" rel="noopener" aria-label="Falar com a livraria no WhatsApp, abre em nova aba">
  <i data-sh-icon="mensagem" class="sh-fab__icon"></i>
</a>
```

## Quando usar

### Use quando

- No celular, a ação da tela precisa ficar à mão enquanto a pessoa rola.
- Há um contato direto, como o WhatsApp da livraria.
- A página é longa e um atalho de volta ao topo ajuda.

### Prefira outra peça quando

- A ação cabe no corpo da página: [Botão](btn.md), com o texto à vista.
- São várias ações: [Menu](menu.md).
- A tela já tem [Barra do pedido](cart-bar.md).
- São os lugares principais do sistema: [Navegação](nav.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-fab` | Sim | O botão redondo. É `<a href>` quando leva a outro lugar e `<button>` quando age na tela |
| `sh-fab__icon` | Sim | O ícone que mostra a ação |
| `aria-label` | Sim | O nome da ação. O botão não tem texto na tela |

## Variantes

| Classe | Como é | Quando usar |
|---|---|---|
| Só `sh-fab` | Cor de destaque, no canto do fim | A ação principal da tela |
| `sh-fab--whatsapp` | Verde | Abrir conversa no WhatsApp |
| `sh-fab--top` | Claro, com sombra, um degrau acima do canto | Voltar ao topo. Pode acompanhar a ação principal |
| `sh-fab--start` | No canto do começo, à esquerda em português | Quando o canto do fim está ocupado |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| À vista | Sem atributo ou `data-visible="true"` | Aparece e responde |
| Escondido | `data-visible="false"` | Some, não recebe toque e sai do teclado e do leitor de tela |
| Foco | Automático, pelo teclado | Ganha o anel de foco |
| Apertado | Automático | Encolhe de leve |

A peça não tem script. Para mostrar o “voltar ao topo” só depois de rolar, a página troca os atributos:

```html
<a class="sh-fab sh-fab--top" id="voltar-topo" href="#conteudo" aria-label="Voltar ao topo" data-visible="false">
  <i data-sh-icon="subir" class="sh-fab__icon"></i>
</a>
<script>
  var topo = document.getElementById('voltar-topo');
  window.addEventListener('scroll', function () {
    var longe = window.scrollY > window.innerHeight;
    topo.setAttribute('data-visible', longe);
  }, { passive: true });
</script>
```

## No celular

O botão respeita a área segura do aparelho e mantém o mesmo tamanho. Ele cobre o que passa por baixo: deixe respiro no fim da página. Se houver barra de navegação embaixo, confira se os dois não se sobrepõem.

## Acessibilidade

- O botão mede 3,5rem, acima da área de toque de 44.
- `aria-label` com a ação. Se abre outra aba, diga no nome.
- O foco do teclado aparece.
- Escondido com `data-visible="false"`, o botão sai sozinho do teclado e do leitor de tela.

## Regras

- **Sempre:** um só botão de ação por tela. O de voltar ao topo é o único que pode ir junto.
- **Sempre:**`aria-label` dizendo o que acontece.
- **Sempre:** ícone na cor do texto do botão. O de duas cores some no fundo cheio.
- **Nunca:** texto dentro do botão. Se a ação precisa de palavra, use o Botão.
- **Nunca:** em cima de total, botão de pagar ou outro controle.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-fab-size` | Largura e altura | `3.5rem` |
| `--sh-fab-offset` | Distância do fundo e do lado, juntas | `var(--sh-space-6)` |
| `--sh-fab-bg` e `--sh-fab-bg-hover` | Fundo, parado e sob o cursor | `var(--sh-action-accent-bg)` e `var(--sh-action-accent-bg-hover)` |
| `--sh-fab-fg` | Cor do ícone | `var(--sh-action-accent-fg)` |
| `--sh-fab-border` | Cor da linha de borda | `var(--sh-action-accent-border)` |
| `--sh-fab-shadow` | Sombra | `var(--sh-shadow-float)` |

O único atributo próprio é `data-visible`. A peça não dispara eventos.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-fab` `sh-fab--start` `sh-fab--top` `sh-fab--whatsapp` `sh-fab__icon`
