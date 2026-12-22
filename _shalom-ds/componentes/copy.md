# Copiar (sh-copy)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra um valor que a pessoa vai colar em outro lugar, como a chave PIX ou o código da inscrição, com um botão que copia e avisa que copiou.

Família: Ações. Script: `/ds/v3/js/shalom-ds-surface.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/copy.html`.

## Exemplo para copiar

```html
<div class="sh-copy" data-sh-copy data-sh-copy-done="Chave copiada">
  <code class="sh-copy__value" id="chave-retiro">retiro@exemplo.org</code>
  <button type="button" class="sh-btn sh-btn--sm sh-copy__button" data-sh-copy-button aria-describedby="chave-retiro" hidden>
    <i data-sh-icon="copiar" class="sh-btn__icon sh-copy__icon"></i>
    <i data-sh-icon="confirmar" class="sh-btn__icon sh-copy__icon--done"></i>
    <span class="sh-btn__label">Copiar chave PIX</span>
  </button>
  <span class="sh-copy__status" role="status" aria-live="polite"></span>
</div>
```

## Quando usar

### Use quando

- A pessoa precisa colar o valor em outro aplicativo: chave PIX, código de inscrição, endereço de um link.
- Digitar o valor à mão daria erro.

### Prefira outra peça quando

- É o pagamento inteiro, com valor e código para ler: [PIX](pix.md).
- É mandar um link para alguém: [Compartilhar](share.md).
- É uma ação que não copia nada: [Botão](btn.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-copy` | Sim | A caixa. Leva `data-sh-copy` |
| `sh-copy__value` | Sim | O valor à vista. Um clique seleciona tudo |
| `sh-copy__button` | Sim | O botão, junto de `sh-btn sh-btn--sm`, com `data-sh-copy-button` |
| `sh-copy__status` | Sim | Recebe a confirmação ou o aviso de falha. Fica vazio até o clique |
| `sh-copy__icon` | Se o botão tiver ícone | A classe vai no ícone de antes de copiar |
| `sh-copy__icon--done` | Se houver `sh-copy__icon` | A classe vai no ícone que entra depois de copiar |

## Variantes

| Classe | Como é | Quando usar |
|---|---|---|
| Sem classe | Valor e botão na mesma linha. Quebra quando falta espaço | Chave PIX, código, link |
| `sh-copy--pre` | Várias linhas, com os espaços e quebras como foram escritos. Rola para o lado se a linha for longa. O texto pode ser selecionado aos pedaços | Aviso pronto para colar, instruções, trecho de código |
| `sh-copy--quiet` | Sem campo de cor: ficam o valor e o botão | Dentro de um bloco que já tem cor própria |

## Estados

| Estado | Como acontece | O que se vê |
|---|---|---|
| Parado | Padrão | Ícone de copiar e o nome do botão |
| Copiado | O script põe `data-copied="true"` na caixa | O ícone vira o de confirmar e aparece “Copiado”. Volta sozinho em 2 segundos |
| Falhou | O navegador recusou a cópia | O valor fica selecionado e um aviso, na cor de erro, ensina a copiar pelo teclado ou pelo toque. A caixa leva `data-copied="false"` |
| Sem script | `shalom-ds-surface.js` não carregou | O botão continua escondido e o valor pode ser selecionado à mão |

## No celular

O botão desce para a linha de baixo quando o valor não cabe ao lado dele. Valor longo sem espaços quebra dentro da caixa.

## Acessibilidade

- A confirmação é lida pelo leitor de tela, porque `sh-copy__status` tem `role="status"` e `aria-live="polite"`. A cor e o ícone só reforçam.
- Escreva no botão o que ele copia, como “Copiar chave PIX”.
- Ligue o botão ao valor com `aria-describedby`, para o leitor de tela dizer o que vai ser copiado.
- O botão é um `<button>`: recebe foco com Tab e responde a Enter e Espaço.

## Regras

- **Sempre:** deixe o botão com `hidden`. O script mostra quando puder copiar.
- **Sempre:**`type="button"` no botão.
- **Sempre:** chame `ShalomSurface.refresh()` quando criar a caixa depois que a página carregou.
- **Nunca:** esconda o valor atrás do botão. Quem não consegue copiar precisa ler.
- **Nunca:** use para senha ou dado sigiloso: o valor fica à vista.

## Referência

| Atributo | Onde | O que faz |
|---|---|---|
| `data-sh-copy` | Na caixa | Liga a cópia |
| `data-sh-copy-button` | No botão | Faz o botão copiar o valor da caixa |
| `data-sh-copy-value` | Na caixa | Copia este texto em vez do que está escrito em `sh-copy__value` |
| `data-sh-copy-done` | Na caixa | Texto da confirmação. Padrão: “Copiado” |

| Evento ou função | O que faz |
|---|---|
| `sh:copy` | Sai da caixa antes de copiar, com o texto em `detail.value`. `preventDefault()` cancela a cópia |
| `ShalomSurface.copy(caixa)` | Copia pelo programa. Aceita o elemento e devolve uma promessa |
| `ShalomSurface.refresh()` | Mostra os botões de caixas criadas depois da carga |

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-copy-padding` | Respiro da caixa | `var(--sh-space-2)`, com `var(--sh-space-3)` no começo da linha. Na de várias linhas, `var(--sh-space-4)` |
| `--sh-copy-bg` | Fundo | `var(--sh-surface-sunken)` |
| `--sh-copy-value-min` | Largura do valor antes de o botão descer | `12rem` |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-copy` `sh-copy--pre` `sh-copy--quiet` `sh-copy__button` `sh-copy__icon` `sh-copy__icon--done` `sh-copy__status` `sh-copy__value`
