# Compartilhar (sh-share)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Manda o link de um evento, de uma célula ou de uma campanha para alguém: pela tela de envio do aparelho, pelo WhatsApp ou copiando o link.

Família: Ações. Script: `/ds/v3/js/shalom-ds-extras.js`, `/ds/v3/js/shalom-ds-surface.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/share.html`.

## Exemplo para copiar

```html
<div class="sh-share" data-sh-share
     data-sh-share-title="Vigília de Pentecostes"
     data-sh-share-text="Vem rezar na Vigília de Pentecostes, sábado, 22h!"
     data-sh-share-url="https://exemplo.org/vigilia">
  <p class="sh-share__label">Compartilhar a Vigília</p>
  <div class="sh-share__actions">
    <button type="button" class="sh-btn sh-btn--secondary sh-share__button" data-sh-share-native hidden>
      <i data-sh-icon="compartilhar" class="sh-btn__icon"></i>
      <span class="sh-btn__label">Compartilhar</span>
    </button>
    <a class="sh-btn sh-btn--secondary sh-share__button sh-share__button--whatsapp"
       href="https://wa.me/?text=Vem%20rezar%20na%20Vig%C3%ADlia%20de%20Pentecostes%2C%20s%C3%A1bado%2C%2022h!%20https%3A%2F%2Fexemplo.org%2Fvigilia"
       target="_blank" rel="noopener">
      <i data-sh-icon="mensagem" class="sh-btn__icon"></i>
      <span class="sh-btn__label">Mandar no WhatsApp</span>
      <span class="sh-visually-hidden">(abre em nova aba)</span>
    </a>
    <div class="sh-copy sh-share__copy" data-sh-copy data-sh-copy-done="Link copiado">
      <code class="sh-copy__value">https://exemplo.org/vigilia</code>
      <button type="button" class="sh-btn sh-btn--sm sh-copy__button" data-sh-copy-button hidden>
        <span class="sh-copy__icon"><i data-sh-icon="link" class="sh-btn__icon"></i></span>
        <span class="sh-copy__icon--done"><i data-sh-icon="confirmar" class="sh-btn__icon"></i></span>
        <span class="sh-btn__label">Copiar link</span>
      </button>
      <span class="sh-copy__status" role="status" aria-live="polite"></span>
    </div>
  </div>
</div>
```

## Quando usar

### Use quando

- A pessoa vai chamar alguém: convite de retiro, célula, vigília.
- A página tem um endereço que vale a pena mandar adiante.

### Prefira outra peça quando

- O valor é uma chave ou um código, e não um convite: [Copiar](copy.md).
- É o pagamento de uma inscrição: [PIX](pix.md).
- É falar com a missão pelo WhatsApp, num botão que fica à mão: [Botão flutuante](fab.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-share` | Sim | A caixa. Leva `data-sh-share` |
| `sh-share__label` | Não | O título, como “Compartilhar a Vigília” |
| `sh-share__actions` | Sim | Coloca os caminhos lado a lado e quebra quando falta espaço |
| `sh-share__button` | Não | O botão da tela de envio ou o link do WhatsApp, junto de `sh-btn` |
| `sh-share__button--whatsapp` | Se for o WhatsApp | Pinta o link de verde |
| `sh-share__copy` | Se houver o link para copiar | Vai na caixa de [Copiar](copy.md), para ela ocupar o resto da linha |

## Variantes

| Caminho | Como montar | Precisa de script |
|---|---|---|
| Tela de envio do aparelho | `<button>` com `data-sh-share-native` e `hidden` | Sim, `shalom-ds-extras.js` |
| WhatsApp | `<a href="https://wa.me/?text=…">` com o texto e o link codificados | Não |
| Copiar o link | Caixa de [Copiar](copy.md) com `sh-share__copy` | Para o botão, sim: `shalom-ds-surface.js` |

Use só os caminhos que fizerem sentido. WhatsApp com o link para copiar resolve a maioria dos casos.

## Estados

| Situação | O que aparece |
|---|---|
| O navegador tem a tela de envio | Os três caminhos |
| O navegador não tem | WhatsApp e o link para copiar. O botão continua escondido |
| Sem script | WhatsApp e o link escrito, que pode ser selecionado à mão |
| A pessoa fecha a tela de envio | Nada muda |
| Link copiado | Igual a [Copiar](copy.md) |

## No celular

Os botões quebram de linha e a caixa do link vai para baixo deles. A tela de envio abre os aplicativos que a pessoa já usa.

## Acessibilidade

- O link do WhatsApp avisa que abre em nova aba com `<span class="sh-visually-hidden">`. Escreva esse aviso junto do link.
- A confirmação da cópia é lida pelo leitor de tela.
- O botão e o link recebem foco com Tab. O botão escondido fica fora da ordem de foco.

## Regras

- **Sempre:** deixe o botão de compartilhar com `hidden`. O script mostra quando o navegador dá conta.
- **Sempre:**`target="_blank"` junto de `rel="noopener"` no link do WhatsApp.
- **Sempre:** o mesmo endereço em `data-sh-share-url`, no link do WhatsApp e no valor para copiar. O script não preenche os dois últimos.
- **Nunca:** deixe o botão de compartilhar como único caminho. Em muito computador ele não aparece.
- **Nunca:** ponha dado de uma pessoa no link ou no texto que vai ser enviado.

## Referência

| Atributo | Onde | O que faz | Se faltar |
|---|---|---|---|
| `data-sh-share` | Na caixa | Liga o compartilhamento do aparelho | O botão não aparece |
| `data-sh-share-title` | Na caixa | Título enviado | Usa o título da página |
| `data-sh-share-text` | Na caixa | Texto enviado | Vai sem texto |
| `data-sh-share-url` | Na caixa | Endereço enviado | Usa o endereço da página aberta |
| `data-sh-share-native` | No botão | Marca o botão que abre a tela de envio | Nada abre |

Para uma caixa criada depois da carga, chame `ShalomDSExtras.refresh(area)` com o elemento que está em volta dela. A peça não tem ajuste próprio: use os de [Botão](btn.md) e [Copiar](copy.md).

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-share` `sh-share__actions` `sh-share__button` `sh-share__button--whatsapp` `sh-share__copy` `sh-share__label`
