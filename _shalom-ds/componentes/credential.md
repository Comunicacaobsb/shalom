# Credencial (sh-credential)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

A credencial que a pessoa mostra na entrada do evento, com o nome, o código para ler e o mesmo código escrito.

Família: Eventos e vendas. Script: `/ds/v3/js/shalom-ds-surface.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/credential.html`.

## Exemplo para copiar

```html
<article class="sh-credential" aria-label="Credencial de Marina Alves Teixeira">
  <header class="sh-credential__head">
    <p class="sh-credential__event"><i data-sh-brand="pomba" class="sh-dove sh-dove--seal"></i> Retiro de jovens</p>
    <span class="sh-badge sh-badge--success sh-credential__status"><span class="sh-badge__dot" aria-hidden="true"></span>Confirmada</span>
  </header>
  <figure class="sh-media sh-media--square sh-credential__qr">
    <div class="sh-media__frame">
      <div class="sh-credential__qr-placeholder" aria-hidden="true">
        <i data-sh-icon="qr" data-sh-icon-size="32" class="sh-credential__qr-icon"></i>
        <span>QR da inscrição</span>
      </div>
    </div>
    <figcaption class="sh-visually-hidden">Código QR da credencial SH-RJ-00417</figcaption>
  </figure>
  <div class="sh-copy sh-credential__code" data-sh-copy data-sh-copy-done="Código copiado">
    <code class="sh-copy__value" id="codigo-credencial">SH-RJ-00417</code>
    <button type="button" class="sh-btn sh-btn--sm sh-copy__button sh-no-print" data-sh-copy-button aria-describedby="codigo-credencial" hidden>
      <span class="sh-copy__icon"><i data-sh-icon="copiar" class="sh-btn__icon"></i></span>
      <span class="sh-copy__icon--done"><i data-sh-icon="confirmar" class="sh-btn__icon"></i></span>
      <span class="sh-btn__label">Copiar código</span>
    </button>
    <span class="sh-copy__status" role="status" aria-live="polite"></span>
  </div>
  <p class="sh-credential__name">Marina Alves Teixeira</p>
  <dl class="sh-definition sh-definition--inline sh-credential__meta">
    <div class="sh-definition__item"><dt>Inscrição</dt><dd>Participante</dd></div>
    <div class="sh-definition__item"><dt>Local</dt><dd>Casa de retiros</dd></div>
  </dl>
</article>
```

## Quando usar

### Use quando

- A pessoa já está inscrita e vai mostrar a credencial na entrada, no celular ou impressa.
- O código precisa também aparecer escrito, para quando a câmera falhar.

### Prefira outra peça quando

- A pessoa ainda está escolhendo a inscrição: [Ingresso](ticket.md).
- É quem está na porta lendo o código: [Leitor de QR](scanner.md).
- São só dados do evento, sem código: [Ficha de dados](definition.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-credential` | Sim | O cartão |
| `sh-credential__head` | Sim | Evento e situação |
| `sh-credential__event` | Sim | O nome do evento |
| `sh-credential__status` | Sim | A situação em uma palavra. Vai junto de `sh-badge` |
| `sh-credential__qr` | Sim | O lugar do código. Vai junto de `sh-media` e `sh-media--square` |
| `sh-media__frame` | Sim | O quadro onde a imagem entra |
| `sh-credential__qr-placeholder` | Não | Ocupa o lugar até a imagem chegar |
| `sh-credential__qr-icon` | Não | O ícone do espaço reservado |
| `sh-credential__code` | Sim | O código escrito. Vai no mesmo elemento de `sh-copy` |
| `sh-copy__value` | Sim | O texto do código |
| `sh-copy__button` | Não | Copiar o código. Nasce com `hidden` |
| `sh-copy__status` | Se houver botão | A confirmação da cópia |
| `sh-credential__name` | Sim | O nome de quem vai entrar |
| `sh-credential__meta` | Não | Inscrição e local. Vai junto de `sh-definition` e `sh-definition--inline` |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Confirmada | `sh-badge--success` com o texto “Confirmada” | A pessoa pode entrar |
| Pendente | `sh-badge--warning` com o texto da pendência | Diz o que falta antes da entrada |
| Cancelada | `sh-badge--danger` com o texto “Cancelada” | Tire também o código: ela não vale na entrada |
| Impressa | Automático ao imprimir | Sai sem sombra, ganha um contorno e não se divide entre duas folhas |

## No celular

O cartão ocupa a largura disponível, até 22rem. O selo de situação desce quando não cabe ao lado do nome do evento. O código escrito fica logo abaixo do QR.

## Acessibilidade

- Dê nome ao `<article>` com `aria-label`, principalmente quando a página tem mais de uma credencial.
- O código existe em texto, para digitar quando a leitura falhar.
- A situação é dita por palavra, além da cor.
- Na imagem do QR, o `alt` diz de quem é a credencial. Depois de trocar o espaço reservado, o `<figcaption>` continua valendo.
- A confirmação da cópia é dita pelo `sh-copy__status`.

## Regras

- **Sempre:** o código escrito junto do QR.
- **Sempre:** a situação em palavra no selo.
- **Sempre:**`sh-no-print` no botão de copiar, para ele não sair no papel.
- **Nunca:** um desenho que imite um QR.
- **Nunca:** documento, telefone ou outro dado sensível na credencial. Ela é mostrada em fila.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-credential-width` | Largura máxima | `22rem` |
| `--sh-credential-border` | Cor do contorno na impressão. Na tela não há contorno | `var(--sh-border-strong)` |
| `--sh-credential-bg` | Fundo | `var(--sh-surface-default)` |
| `--sh-credential-shadow` | Sombra na tela | `var(--sh-shadow-raised)` |

| Atributo ou evento | Onde | Para quê |
|---|---|---|
| `data-sh-copy` | `sh-credential__code` | Liga a cópia |
| `data-sh-copy-button` | Botão | Marca quem copia |
| `data-sh-copy-done` | `sh-credential__code` | Texto da confirmação |
| `sh:copy` | `sh-credential__code` | Evento da cópia |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-credential` `sh-credential__code` `sh-credential__event` `sh-credential__head` `sh-credential__meta` `sh-credential__name` `sh-credential__qr` `sh-credential__qr-icon` `sh-credential__qr-placeholder` `sh-credential__status`
