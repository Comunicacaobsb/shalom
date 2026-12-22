# Chave (sh-switch)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Liga ou desliga algo que vale na hora, como o lembrete da hora de adoração.

Família: Formulário. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/switch.html`.

## Exemplo para copiar

```html
<label class="sh-switch">
  <input class="sh-switch__input" type="checkbox" role="switch" name="lembrete" checked>
  <span class="sh-switch__track"><span class="sh-switch__thumb"></span></span>
  <span class="sh-switch__label">Lembrar minha hora de adoração</span>
  <span class="sh-switch__state" aria-hidden="true"><span class="sh-switch__on">Ligado</span><span class="sh-switch__off">Desligado</span></span>
  <span class="sh-switch__hint">Aviso no celular uma hora antes.</span>
</label>
```

## Quando usar

### Use quando

- Liga ou desliga algo que vale na hora, sem botão de salvar.
- É uma preferência da pessoa ou do sistema: lembrete, aviso, pedidos abertos.

### Prefira outra peça quando

- A escolha só vale depois de salvar ou enviar, como um aceite: [Caixa de marcar](checkbox.md).
- São duas opções com nome próprio, como retirar ou receber: [Escolha única](radio.md).
- É trocar a visão do conteúdo: [Alternador](segmented.md).
- É filtrar uma lista: [Filtro em pílula](chip.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-switch` | Sim | O `<label>` que envolve tudo |
| `sh-switch__input` | Sim | `<input type="checkbox" role="switch">`. Fica recortado, mas recebe foco |
| `sh-switch__track` | Sim | O trilho. Vem logo depois do input |
| `sh-switch__thumb` | Sim | A bolinha, dentro do trilho |
| `sh-switch__label` | Sim | O que fica ligado. O texto não muda com o estado |
| `sh-switch__state` | Não | A palavra do estado, com `aria-hidden="true"`. Recomendada |
| `sh-switch__on` e `sh-switch__off` | Se houver `sh-switch__state` | As duas palavras. Só uma aparece |
| `sh-switch__hint` | Não | Uma frase de ajuda |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| Sem classe | Trilho de 44 por 24 | Uma preferência por linha |
| `sh-switch--sm` | Trilho de 36 por 20 e texto menor. A linha continua com 44 | Painel denso |
| `sh-switch--inline` | Fica lado a lado | Duas ou três chaves curtas |
| `sh-switch--card` | Ganha contorno e respiro. Ligada, muda o fundo e o contorno | Uma preferência que merece destaque |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Desligada | Sem `checked` | Bolinha à esquerda, "Desligado" |
| Ligada | `checked` | Trilho na cor principal, bolinha à direita, "Ligado" |
| Travada | `disabled` | Perde a cor e não responde. Diga o motivo na ajuda |
| Erro | `aria-invalid="true"` no input, ou `data-state="error"` no `sh-field` ou no `sh-fieldset` | Contorno na cor de perigo. O texto do erro é você quem escreve |

## Salvar na hora

A peça só muda o desenho. Quem grava é o seu código, no evento `change`. Se a gravação falhar, volte `checked` ao valor anterior e diga o que houve.

```js
const chave = document.querySelector('[name="lembrete"]');
chave.addEventListener('change', async () => {
  const ok = await salvarLembrete(chave.checked); // sua função
  if (!ok) chave.checked = !chave.checked;
});
```

## No celular

- A linha inteira é o alvo, com pelo menos 44 de altura.
- Texto longo quebra ao lado do trilho. A palavra do estado fica embaixo.
- Toca-se para trocar. Não precisa arrastar.

## Acessibilidade

- Com `role="switch"`, o leitor de tela anuncia ligado ou desligado.
- Por isso a palavra do estado leva `aria-hidden="true"`: sem ele, seria lida duas vezes.
- Tab chega e Espaço troca.
- O estado aparece pela posição e pela palavra, além da cor.
- No tema base, claro e escuro, o trilho desligado tem pelo menos 4,3 para 1 contra o fundo.

## Regras

- **Sempre:**`role="switch"` no input.
- **Sempre:** texto fixo, dizendo o que liga: "Receber avisos", e não "Ligar ou desligar".
- **Nunca:** chave num formulário que só vale ao salvar.
- **Nunca:** chave para aceitar regulamento ou consentimento.
- **Nunca:** trocar o trilho por classe: o estado vem de `checked`.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-switch-track-w` | Largura do trilho | `2.75rem` |
| `--sh-switch-track-h` | Altura do trilho | `1.5rem` |
| `--sh-switch-thumb` | Tamanho da bolinha | `1rem` |
| `--sh-switch-pad` | Folga da bolinha até a borda | `0.1875rem` |
| `--sh-choice-gap` | Vão entre o trilho e o texto | `var(--sh-space-3)` |
| `--sh-choice-font-size` | Tamanho do texto | `var(--sh-font-size-md)` |

| Atributo, no input | O que faz |
|---|---|
| `role="switch"` | Faz o leitor de tela falar em ligado e desligado |
| `checked` | Começa ligada |
| `disabled` | Trava |
| `name` | Vai no formulário quando ligada |
| `change` (evento) | Avisa que a pessoa trocou |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-switch` `sh-switch--card` `sh-switch--inline` `sh-switch--sm` `sh-switch__hint` `sh-switch__input` `sh-switch__label` `sh-switch__off` `sh-switch__on` `sh-switch__state` `sh-switch__thumb` `sh-switch__track`
