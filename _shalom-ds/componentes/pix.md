# PIX (sh-pix)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra como pagar ou doar por PIX: o código para ler, a chave para copiar e o valor, juntos.

Família: Eventos e vendas. Script: `/ds/v3/js/shalom-ds-surface.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/pix.html`.

## Exemplo para copiar

```html
<div class="sh-pix">
  <div class="sh-pix__qr">
    <figure class="sh-media sh-media--square sh-pix__qr-frame">
      <div class="sh-media__frame">
        <div class="sh-pix__qr-placeholder" aria-hidden="true">
          <i data-sh-icon="qr" data-sh-icon-size="32"></i>
          <span class="sh-caption">QR do banco</span>
        </div>
      </div>
      <figcaption class="sh-visually-hidden">Código QR do PIX de R$&nbsp;25,00</figcaption>
    </figure>
  </div>
  <div class="sh-pix__details">
    <h3 class="sh-pix__title">Inscrição da vigília</h3>
    <p class="sh-pix__lede">Pague no aplicativo do seu banco e guarde o comprovante.</p>
    <div class="sh-copy sh-pix__key" data-sh-copy data-sh-copy-done="Chave copiada">
      <code class="sh-copy__value" id="pix-vigilia">vigilia@exemplo.org</code>
      <button type="button" class="sh-btn sh-btn--sm sh-copy__button" data-sh-copy-button aria-describedby="pix-vigilia" hidden>
        <span class="sh-copy__icon"><i data-sh-icon="copiar" class="sh-btn__icon"></i></span>
        <span class="sh-copy__icon--done"><i data-sh-icon="confirmar" class="sh-btn__icon"></i></span>
        <span class="sh-btn__label">Copiar chave PIX</span>
      </button>
      <span class="sh-copy__status" role="status" aria-live="polite"></span>
    </div>
    <dl class="sh-definition sh-pix__meta">
      <div class="sh-definition__item"><dt>Valor</dt><dd>R$&nbsp;25,00</dd></div>
      <div class="sh-definition__item"><dt>Tipo de chave</dt><dd>E-mail</dd></div>
      <div class="sh-definition__item"><dt>Favorecido</dt><dd>Equipe da Vigília</dd></div>
    </dl>
  </div>
</div>
```

## Quando usar

### Use quando

- A pessoa paga ou doa por PIX e precisa do código, da chave e do valor juntos.
- Ela pode estar no computador, lendo o QR, ou no celular, copiando a chave.

### Prefira outra peça quando

- É só um valor para copiar, sem pagamento: [Copiar](copy.md).
- A pessoa ainda vai escolher como pagar: [Forma de pagamento](payment-option.md).
- É conferir os itens antes de pagar: [Resumo do pedido](summary.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-pix` | Sim | O bloco. Não tem fundo nem moldura próprios |
| `sh-pix__qr` | Se houver QR | A coluna do código |
| `sh-pix__qr-frame` | Se houver QR | A moldura quadrada. Vai junto de `sh-media` e `sh-media--square` |
| `sh-media__frame` | Se houver QR | Onde a imagem entra |
| `sh-pix__qr-placeholder` | Não | Ocupa o lugar até a imagem chegar |
| `sh-pix__details` | Sim | Junta texto, chave e dados |
| `sh-pix__title` | Sim | O que se está pagando |
| `sh-pix__lede` | Não | Uma frase de orientação |
| `sh-pix__key` | Sim | A chave. Vai no mesmo elemento de `sh-copy`, com `data-sh-copy` |
| `sh-copy__value` | Sim | A chave escrita |
| `sh-copy__button` | Sim | O botão de copiar. Nasce com `hidden` e o script mostra |
| `sh-copy__status` | Sim | Onde sai “Chave copiada” |
| `sh-pix__meta` | Sim | Valor, tipo de chave e favorecido. Vai junto de `sh-definition` |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| `sh-pix` | QR com 9rem de lado | Página de doação ou de pagamento |
| `sh-pix--compact` | QR com 6.5rem e menos espaço | Dentro de um painel ou de uma coluna estreita |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Chave copiada | Automático, ao tocar no botão | O ícone vira o de confirmado, aparece “Chave copiada” e o script avisa o leitor de tela |
| Falha ao copiar | Automático | A chave fica selecionada e o aviso pede para copiar à mão |
| Sem script | Nada a fazer | O botão não aparece e a chave continua selecionável |

## No celular

O QR fica em cima e os dados descem para baixo dele. Quem está no próprio celular não consegue ler o QR da tela, por isso a chave e o botão de copiar vão sempre juntos.

## Acessibilidade

- O botão diz o que copia e aponta para a chave com `aria-describedby`.
- A confirmação é dita pelo `sh-copy__status`, com `aria-live="polite"`.
- Enquanto o QR não chega, o `<figcaption>` descreve o espaço. Na imagem, escreva no `alt` o que se paga e o valor.
- Os dados usam `<dl>`, então o leitor de tela liga cada nome ao seu valor.

## Regras

- **Sempre:** a chave escrita, mesmo com o QR.
- **Sempre:** o valor e o favorecido à vista, para a pessoa conferir com o que o banco mostra.
- **Sempre:** ajuste o nível do título à página. O `sh-pix__title` vale em `h2` ou `h3`.
- **Nunca:** um desenho que imite um QR. Use a imagem de verdade ou o espaço reservado.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-pix-qr-size` | Lado do QR | `9rem`, e `6.5rem` na compacta |

| Atributo ou evento | Onde | Para quê |
|---|---|---|
| `data-sh-copy` | `sh-pix__key` | Liga a cópia |
| `data-sh-copy-button` | Botão | Marca quem copia |
| `data-sh-copy-value` | `sh-pix__key` | Copia um valor diferente do escrito, como o código PIX inteiro |
| `data-sh-copy-done` | `sh-pix__key` | Texto da confirmação. Padrão: Copiado |
| `sh:copy` | `sh-pix__key` | Evento da cópia |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-pix` `sh-pix--compact` `sh-pix__details` `sh-pix__key` `sh-pix__lede` `sh-pix__meta` `sh-pix__qr` `sh-pix__qr-frame` `sh-pix__qr-placeholder` `sh-pix__title`
