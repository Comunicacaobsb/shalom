# Leitor de QR (sh-scanner)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Lê o código da credencial na entrada do evento e mostra o resultado com cor, forma, ícone e frase.

Família: Eventos e vendas. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/scanner.html`.

## Exemplo para copiar

```html
<div class="sh-scanner" data-state="idle">
  <div class="sh-scanner__viewport">
    <div class="sh-scanner__frame" aria-hidden="true">
      <span class="sh-scanner__corner sh-scanner__corner--tl"></span>
      <span class="sh-scanner__corner sh-scanner__corner--tr"></span>
      <span class="sh-scanner__corner sh-scanner__corner--bl"></span>
      <span class="sh-scanner__corner sh-scanner__corner--br"></span>
    </div>
  </div>
  <p class="sh-scanner__status" role="status" aria-live="assertive">
    <span class="sh-scanner__icon sh-scanner__icon--idle"><i data-sh-icon="qr"></i></span>
    <span class="sh-spinner sh-spinner--sm sh-scanner__icon sh-scanner__icon--reading" aria-hidden="true"></span>
    <span class="sh-scanner__icon sh-scanner__icon--success"><i data-sh-icon="pronto"></i></span>
    <span class="sh-scanner__icon sh-scanner__icon--error"><i data-sh-icon="erro"></i></span>
    <span class="sh-scanner__text">Aponte a câmera para o QR da credencial</span>
  </p>
  <details class="sh-scanner__fallback">
    <summary>A câmera não leu? Digite o código</summary>
    <form class="sh-stack" data-sh-form>
      <div class="sh-field">
        <label class="sh-field__label" for="codigo-digitado">Código da credencial</label>
        <input class="sh-input sh-input--numeric" id="codigo-digitado" name="codigo" type="text" autocomplete="off" autocapitalize="characters" required data-sh-error="Escreva o código que está na credencial." aria-describedby="codigo-digitado-erro">
        <p class="sh-field__error" id="codigo-digitado-erro" aria-live="polite"></p>
      </div>
      <button type="submit" class="sh-btn"><span class="sh-btn__label">Conferir código</span></button>
    </form>
  </details>
</div>
```

## Quando usar

### Use quando

- A equipe da entrada confere credenciais lendo o QR com a câmera.
- Há fila e o resultado precisa ser entendido de relance.

### Prefira outra peça quando

- É a pessoa mostrando a própria credencial: [Credencial](credential.md).
- É achar alguém pelo nome: [Busca](search.md).
- É um recado fixo da página, sem leitura: [Aviso](alert.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-scanner` | Sim | O bloco. Leva o `data-state` |
| `sh-scanner__viewport` | Sim | A janela quadrada da câmera |
| `sh-scanner__frame` | Sim | A área da mira |
| `sh-scanner__corner` | Sim | Os quatro cantos, cada um com a sua posição: `sh-scanner__corner--tl`, `sh-scanner__corner--tr`, `sh-scanner__corner--bl` e `sh-scanner__corner--br` |
| `sh-scanner__status` | Sim | O resultado, com `role="status"` |
| `sh-scanner__text` | Sim | A frase que diz o que houve |
| `sh-scanner__icon` | Sim | A caixa de cada ícone |
| `sh-scanner__icon--idle` | Sim | Ícone de espera |
| `sh-scanner__icon--reading` | Sim | O `sh-spinner` da leitura |
| `sh-scanner__icon--success` | Sim | Ícone de entrada liberada |
| `sh-scanner__icon--error` | Sim | Ícone de recusa |
| `sh-scanner__fallback` | Se não houver outra forma de digitar | Um `<details>` com o campo do código |
| `sh-field__label` | Se houver o campo | O nome do campo |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Esperando | `data-state="idle"` | Fundo escuro, cantos abertos e ícone de código |
| Lendo | `data-state="reading"` | Janela em azul de informação, cantos piscando e indicador de carga |
| Liberada | `data-state="success"` | Os cantos somem, a janela fecha num contorno de sucesso e o ícone muda |
| Recusada | `data-state="error"` | Contorno e fundo de perigo, com ícone de erro |

Ao mudar o `data-state`, troque também o texto do `sh-scanner__text`. A volta para a espera é decisão da aplicação: deixe tempo para ler o resultado ou um botão para a próxima leitura.

## No celular

É o uso principal. A janela é quadrada e ocupa a largura disponível, até 22rem. A câmera preenche o quadro e o que sobra é cortado.

## Acessibilidade

- O resultado usa `aria-live="assertive"`: cada leitura interrompe a anterior.
- Cada estado tem forma, ícone e frase, além da cor.
- A mira é decorativa, com `aria-hidden="true"`.
- Dê um `aria-label` ao `<video>`.
- O campo para digitar atende quem não consegue mirar a câmera.
- Com pouco movimento ligado no aparelho, os cantos param de piscar.
- Som e vibração, se houver, são da aplicação.

## Regras

- **Sempre:** os quatro ícones no HTML. O `data-state` escolhe qual aparece.
- **Sempre:** ícone dentro de um `<span>` com a classe do estado, como no exemplo.
- **Sempre:** o nome da pessoa no resultado liberado, para a equipe conferir.
- **Sempre:** diga o que fazer quando recusar.
- **Nunca:** só a cor ou só o som para dizer o resultado.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-scanner-width` | Largura máxima | `22rem` |
| `--sh-scanner-ink` | Cor dos cantos na espera | `var(--sh-text-inverse)` |
| `--sh-scanner-status-bg` | Fundo do resultado na espera | `var(--sh-surface-sunken)` |
| `--sh-scanner-status-ink` | Texto do resultado na espera | `var(--sh-text-default)` |

Lendo, liberada e recusada trocam essas cores sozinhas.

| Atributo ou evento | Onde | Para quê |
|---|---|---|
| `data-state` | `sh-scanner` | `idle`, `reading`, `success` ou `error`, escrito pela aplicação |
| `submit` | Formulário do código | Evento do navegador para conferir o código digitado |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-scanner` `sh-scanner__corner` `sh-scanner__corner--bl` `sh-scanner__corner--br` `sh-scanner__corner--tl` `sh-scanner__corner--tr` `sh-scanner__fallback` `sh-scanner__frame` `sh-scanner__icon` `sh-scanner__icon--error` `sh-scanner__icon--idle` `sh-scanner__icon--reading` `sh-scanner__icon--success` `sh-scanner__status` `sh-scanner__text` `sh-scanner__viewport`
