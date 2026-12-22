# Carregando (sh-loading)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Avisa, com um sinal que gira e um texto, que algo está chegando. É para quando ainda não se sabe o que vem.

Família: Retorno e camadas. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/loading.html`.

## Exemplo para copiar

```html
<div class="sh-loading" aria-busy="true">
  <span class="sh-spinner sh-loading__spinner" role="status">
    <span class="sh-visually-hidden">Carregando os inscritos</span>
  </span>
  <p class="sh-loading__title">Carregando os inscritos</p>
  <p class="sh-loading__text">Estamos buscando as fichas do retiro de jovens.</p>
</div>
```

## Quando usar

### Use quando

- A espera ocupa uma área grande, como uma página ou um painel, e não se sabe a forma do que vem.
- A pessoa precisa ler o que está sendo esperado.

### Prefira outra peça quando

- Já se sabe a forma do conteúdo: [Esqueleto](skeleton.md).
- A espera é dentro de um botão ou de uma linha: [Indicador de carga](spinner.md).
- Dá para medir quanto falta: [Progresso](progress.md).
- A busca terminou e não há nada: [Estado vazio](empty.md).
- A busca falhou: [Estado de erro](error-state.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-loading` | Sim | O bloco centrado. Leva `aria-busy="true"` |
| `sh-loading__spinner` | Sim | O sinal que gira. Vai no mesmo elemento de `sh-spinner`, com `role="status"` e o texto escondido |
| `sh-loading__title` | Sim | O que está carregando |
| `sh-loading__text` | Não | Uma frase a mais, quando ajuda |
| `sh-loading__action` | Não | Saída para quem não quer esperar, como cancelar |

## Variantes

```html
<div class="sh-loading sh-loading--compact" aria-busy="true">
  <span class="sh-spinner sh-loading__spinner" role="status">
    <span class="sh-visually-hidden">Carregando a escala</span>
  </span>
  <p class="sh-loading__title">Carregando a escala</p>
</div>
```

```html
<div class="sh-loading" aria-busy="true">
  <span class="sh-spinner sh-loading__spinner" role="status">
    <span class="sh-visually-hidden">Gerando o relatório da lanchonete</span>
  </span>
  <p class="sh-loading__title">Gerando o relatório da lanchonete</p>
  <p class="sh-loading__text">O relatório junta as vendas do mês.</p>
  <div class="sh-loading__action"><button type="button" class="sh-btn sh-btn--ghost"><span class="sh-btn__label">Cancelar o relatório</span></button></div>
</div>
```

| Classe | Como é | Quando usar |
|---|---|---|
| Sem variante | Respiro grande em volta | Página ou painel inteiro |
| `sh-loading--compact` | Respiro e intervalos menores | Cartão, gaveta ou área baixa |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Esperando | A aplicação põe o bloco no lugar do conteúdo | O sinal gira até o bloco sair |
| Chegou | A aplicação troca o bloco pelo conteúdo | A peça não sai sozinha |
| Nada encontrado | Troque por [Estado vazio](empty.md) | Explica e mostra o primeiro passo |
| Falhou ou passou de 10 segundos | Troque por [Estado de erro](error-state.md) | Explica e oferece tentar de novo |

## No celular

- O bloco fica centrado e usa a largura disponível.
- Os botões da ação quebram em mais de uma linha se não couberem.

## Acessibilidade

- O `role="status"` fica só no sinal. Não repita no `sh-loading`, para o aviso não ser lido duas vezes.
- O texto escondido do sinal diz o que está carregando e repete o título.
- Com movimento reduzido no aparelho, o arco fica parado. O texto continua dizendo que há espera.
- Quando o conteúdo chegar, tire o `aria-busy` junto com o bloco.

## Regras

- **Sempre:** diga o que está carregando, como "Carregando os inscritos".
- **Sempre:** troque o bloco por erro ou vazio quando a espera acabar sem conteúdo.
- **Nunca:** deixe o bloco por mais de 10 segundos sem explicação.
- **Nunca:** um `sh-loading` para cada item de uma lista. Use um só para a área.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-feedback-state-padding` | Respiro de cima e de baixo | `var(--sh-space-10)`; `var(--sh-space-6)` na compacta |
| `--sh-spinner-size` | Tamanho do sinal, posto no `sh-loading__spinner` | `var(--sh-icon-size-xl)` |
| `--sh-spinner-color` | Cor do sinal | `var(--sh-text-accent)` |

A peça não tem atributos, script nem eventos próprios.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-loading` `sh-loading--compact` `sh-loading__action` `sh-loading__spinner` `sh-loading__text` `sh-loading__title`
