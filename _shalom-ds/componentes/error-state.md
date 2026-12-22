# Estado de erro (sh-error-state)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

O que aparece no lugar do conteúdo quando ele não carrega. Diz o que falhou, se é passageiro, e dá uma saída.

Família: Retorno e camadas. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/error-state.html`.

## Exemplo para copiar

```html
<div role="status">
  <div class="sh-error-state">
    <i data-sh-icon="alerta" data-sh-icon-size="56" class="sh-error-state__illustration"></i>
    <p class="sh-error-state__title">Não foi possível carregar as inscrições</p>
    <p class="sh-error-state__text">A conexão falhou. Costuma ser passageiro.</p>
    <div class="sh-error-state__action">
      <button type="button" class="sh-btn"><i data-sh-icon="atualizar" class="sh-btn__icon"></i><span class="sh-btn__label">Tentar de novo</span></button>
    </div>
  </div>
</div>
```

## Quando usar

### Use quando

- A página, a lista ou o painel não carregou.
- A pessoa não pode ver o que pediu, ou aquilo não existe mais.

### Prefira outra peça quando

- Não há nada ainda, e isso é normal: [Estado vazio](empty.md).
- Uma ação falhou e o conteúdo continua na tela: [Aviso](alert.md) ou [Aviso passageiro](toast.md).
- O erro é de um campo: [Campo](field.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-error-state` | Sim | Centraliza o conjunto numa coluna estreita |
| `sh-error-state__title` | Sim | O que não funcionou |
| `sh-error-state__text` | Sim | Se é passageiro e o que fazer |
| `sh-error-state__illustration` | Não | Um ícone que combina com a falha |
| `sh-error-state__action` | Se há saída | Tentar de novo, voltar ou ir para outro lugar |

## Variantes

```html
<div class="sh-error-state sh-error-state--compact">
  <i data-sh-icon="alerta" class="sh-error-state__illustration"></i>
  <p class="sh-error-state__title">A programação não carregou</p>
  <p class="sh-error-state__text">Confira a internet e tente de novo.</p>
  <div class="sh-error-state__action">
    <button type="button" class="sh-btn sh-btn--sm"><i data-sh-icon="atualizar" class="sh-btn__icon"></i><span class="sh-btn__label">Tentar de novo</span></button>
  </div>
</div>
```

| Classe | O que muda | Quando usar |
|---|---|---|
| `sh-error-state` | Respiro grande | A página ou a seção principal falhou |
| `sh-error-state--compact` | Menos respiro; ícone menor, sem `data-sh-icon-size` | Só um cartão ou painel falhou |

## Estados

```html
<div class="sh-error-state">
  <i data-sh-icon="cadeado" data-sh-icon-size="56" class="sh-error-state__illustration"></i>
  <p class="sh-error-state__title">Você não tem acesso a esta célula</p>
  <p class="sh-error-state__text">Peça a liberação a quem coordena a célula.</p>
  <div class="sh-error-state__action">
    <button type="button" class="sh-btn"><span class="sh-btn__label">Voltar ao início</span></button>
  </div>
</div>
```

```html
<div class="sh-error-state">
  <i data-sh-icon="alerta" data-sh-icon-size="56" class="sh-error-state__illustration"></i>
  <p class="sh-error-state__title">Este evento não está mais disponível</p>
  <p class="sh-error-state__text">O endereço pode ter mudado.</p>
  <div class="sh-error-state__action">
    <a class="sh-btn" href="/eventos"><span class="sh-btn__label">Ver os eventos</span></a>
  </div>
</div>
```

```html
<div class="sh-error-state">
  <i data-sh-icon="alerta" data-sh-icon-size="56" class="sh-error-state__illustration"></i>
  <p class="sh-error-state__title">Não foi possível carregar as inscrições</p>
  <p class="sh-error-state__text">Buscando outra vez.</p>
  <div class="sh-error-state__action">
    <button type="button" class="sh-btn" data-loading="true" aria-busy="true"><span class="sh-spinner sh-btn__spinner" aria-hidden="true"></span><span class="sh-btn__label">Tentando de novo</span></button>
  </div>
</div>
```

| Situação | O que o texto diz | Ação |
|---|---|---|
| Falha passageira: rede ou demora | Que costuma ser passageiro | Tentar de novo |
| Sem acesso | O que falta e a quem pedir | Voltar. Tentar de novo não resolve |
| Não existe mais | O que aconteceu | Um caminho para outro lugar |
| Tentando de novo | Que está buscando | O botão com `data-loading="true"` e `aria-busy="true"` |

## No celular

A peça ocupa a largura da tela, continua centralizada, o título quebra em linhas e os botões passam para baixo quando não cabem.

## Acessibilidade

- Ponha `role="status"` no contêiner que troca de conteúdo. Ele precisa estar na página antes da falha, para o leitor de tela anunciar.
- O título diz a falha em palavras. O ícone é só reforço.
- O ícone já entra escondido do leitor de tela.
- Se o botão sai da tela ao tentar de novo, leve o foco para o título do que carregou.

## Regras

- **Sempre:** diga o que falhou em palavras de quem usa, sem código de erro no título.
- **Sempre:** dê uma saída quando existir.
- **Nunca:** erro que some sozinho.
- **Nunca:** botão de tentar de novo quando a causa não muda.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-feedback-state-padding` | Respiro em cima e embaixo | `var(--sh-space-10)`; `var(--sh-space-6)` no compacto |
| `--sh-feedback-illustration-size` | Tamanho do ícone sem `data-sh-icon-size` | `3.5rem`; `var(--sh-icon-size-xl)` no compacto |

A peça não tem atributos nem eventos próprios. O botão segue o que está em [Botão](btn.md).

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-error-state` `sh-error-state--compact` `sh-error-state__action` `sh-error-state__illustration` `sh-error-state__text` `sh-error-state__title`
