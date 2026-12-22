# Grupo de campos (sh-fieldset)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Junta, debaixo de um título, os campos ou as opções que respondem à mesma pergunta, como o contato de um familiar ou o jeito de ir ao retiro.

Família: Formulário. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/fieldset.html`.

## Exemplo para copiar

```html
<fieldset class="sh-fieldset" aria-describedby="familiar-dica">
  <legend class="sh-fieldset__legend">Contato de um familiar</legend>
  <p class="sh-fieldset__hint" id="familiar-dica">Avisamos essa pessoa se você precisar de ajuda no retiro.</p>
  <div class="sh-fieldset__body">
    <div class="sh-field sh-field--required">
      <label class="sh-field__label" for="familiar-nome">Nome</label>
      <input class="sh-input" id="familiar-nome" name="familiar-nome" type="text" autocomplete="off" required>
    </div>
    <div class="sh-field sh-field--required">
      <label class="sh-field__label" for="familiar-fone">Telefone</label>
      <input class="sh-input" id="familiar-fone" name="familiar-fone" type="text" inputmode="numeric" required>
    </div>
  </div>
</fieldset>
```

## Quando usar

### Use quando

- Dois ou mais campos tratam do mesmo assunto.
- Há uma lista de opções de uma mesma pergunta, para marcar uma ou várias.
- O formulário é longo e precisa de partes com título.

### Prefira outra peça quando

- É um campo só: [Campo](field.md).
- O formulário é dividido em passos, um por vez: [Etapas](stepper.md).
- É uma área de trabalho com título e ações: [Painel](panel.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-fieldset` | Sim | O grupo, sempre num `<fieldset>` |
| `sh-fieldset__legend` | Sim | O título do grupo, num `<legend>`, como primeiro filho |
| `sh-fieldset__hint` | Não | Uma explicação que vale para o grupo todo |
| `sh-fieldset__body` | Se houver mais de um controle | Empilha os campos com o mesmo espaço |
| `sh-fieldset__body--options` | Se forem caixas ou opções | Aproxima os itens, porque são da mesma pergunta |

## Variantes

| Classe | Como é | Quando usar |
|---|---|---|
| Sem classe | Sem contorno e sem respiro | O padrão. O título e o espaço já separam |
| `sh-fieldset--boxed` | Campo de cor com respiro, sem contorno. O título fica dentro | Fechar um grupo à vista |
| `sh-fieldset--sunken` | Fundo mais escuro, sem contorno | Confirmações no fim do formulário |
| `sh-fieldset--flush` | Tira o respiro | Junto de `sh-fieldset--boxed`, num grupo dentro de outro |

## Estados

```html
<fieldset class="sh-fieldset" data-state="error" aria-describedby="ida-erro">
  <legend class="sh-fieldset__legend">Como você vai ao retiro?</legend>
  <div class="sh-fieldset__body sh-fieldset__body--options">
    <label class="sh-radio">
      <input class="sh-radio__input" type="radio" name="ida" value="onibus" required aria-invalid="true">
      <span class="sh-radio__box"></span>
      <span class="sh-radio__label">No ônibus da comunidade</span>
    </label>
    <label class="sh-radio">
      <input class="sh-radio__input" type="radio" name="ida" value="carona" aria-invalid="true">
      <span class="sh-radio__box"></span>
      <span class="sh-radio__label">De carona</span>
    </label>
    <label class="sh-radio">
      <input class="sh-radio__input" type="radio" name="ida" value="carro" aria-invalid="true">
      <span class="sh-radio__box"></span>
      <span class="sh-radio__label">No meu carro</span>
    </label>
  </div>
  <p class="sh-field__error" id="ida-erro" aria-live="polite"><i data-sh-icon="alerta" data-sh-icon-size="16"></i><span>Escolha como você vai.</span></p>
</fieldset>
```

| Estado | Como ligar | O que acontece |
|---|---|---|
| Erro | `data-state="error"` no grupo, `aria-invalid="true"` em cada input e o texto num `sh-field__error`, ligado por `aria-describedby` no grupo | Caixas, opções, alternador e opção em cartão ganham o contorno de perigo. Entrada de texto não muda: marque o erro no [Campo](field.md) dela |
| Desligado | `disabled` no `<fieldset>` | O navegador desliga tudo o que está dentro, e o título e a dica perdem a cor. |

## No celular

O grupo ocupa a largura da coluna e os campos ficam um embaixo do outro. Conteúdo largo não estica a página.

## Acessibilidade

- O `<legend>` dá nome ao grupo, e o leitor de tela fala esse nome junto dos controles.
- Ligue a dica ao `<fieldset>` com `aria-describedby`.
- O erro do grupo precisa de texto, ligado do mesmo jeito, e de `aria-invalid="true"` nos inputs. A cor do contorno sozinha não explica. O script não liga sozinho.
- Cada campo de dentro continua com o próprio nome.

## Regras

- **Sempre:**`<fieldset>` e `<legend>` de verdade, com o `legend` primeiro.
- **Sempre:** título curto, que diga o assunto ou faça a pergunta.
- **Nunca:** troque o grupo por um `<div>` com um título comum.
- **Nunca:** use `sh-fieldset--boxed` em volta de cada campo.

## Referência

| Atributo | Onde | O que faz |
|---|---|---|
| `disabled` | No `<fieldset>` | Desliga o grupo |
| `data-state="error"` | No `<fieldset>` | Marca o erro nas opções de dentro |

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-fieldset-padding` | Respiro de dentro | `0`. Com `--boxed` ou `--sunken`, `var(--sh-space-5)` |
| `--sh-fieldset-gap` | Espaço entre os itens | `var(--sh-space-5)`. Nas opções, `var(--sh-space-2)` |
| `--sh-fieldset-bg` | Fundo das versões `--boxed` e `--sunken` | `var(--sh-surface-default)`. Com `--sunken`, `var(--sh-surface-sunken)` |
| `--sh-fieldset-border-width` | Espessura do contorno | `0` |
| `--sh-fieldset-border-color` | Cor do contorno | `var(--sh-border-subtle)` |
| `--sh-fieldset-legend-inset` | Respiro dos lados do título | `0` |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-fieldset` `sh-fieldset--boxed` `sh-fieldset--flush` `sh-fieldset--sunken` `sh-fieldset__body` `sh-fieldset__body--options` `sh-fieldset__hint` `sh-fieldset__legend`
