# Ações do formulário (sh-form-actions)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Junta no fim do formulário os botões que o fecham, com a ação principal por último. Em espaço estreito, os botões empilham e ocupam a largura toda.

Família: Formulário. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/form-actions.html`.

## Exemplo para copiar

```html
<form action="/inscricao" method="post" data-sh-form>
  <div class="sh-field">
    <label class="sh-field__label" for="nome-retiro">Nome completo</label>
    <input class="sh-input" id="nome-retiro" name="nome" type="text" autocomplete="name" value="Ana Beatriz Moura">
  </div>
  <div class="sh-form-actions">
    <p class="sh-form-actions__note">Você poderá revisar tudo antes de pagar.</p>
    <div class="sh-form-actions__group">
      <button type="button" class="sh-btn sh-btn--ghost"><span class="sh-btn__label">Salvar rascunho</span></button>
      <button type="submit" class="sh-btn sh-btn--primary"><span class="sh-btn__label">Confirmar inscrição</span></button>
    </div>
  </div>
</form>
```

## Quando usar

### Use quando

- Um formulário termina com salvar, enviar ou continuar.
- Há uma ação principal e uma ou duas secundárias.

### Prefira outra peça quando

- É uma ação solta na tela: [Botão](btn.md).
- A pergunta abre por cima da tela e espera resposta: [Janela](modal.md).
- É o total de um pedido com o próximo passo: [Barra do pedido](cart-bar.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-form-actions` | Sim | A barra. Mede a própria largura para decidir quando empilhar |
| `sh-form-actions__group` | Sim | Os botões, com as secundárias primeiro e a principal por último |
| `sh-form-actions__note` | Não | Uma frase curta sobre o que acontece ao confirmar |
| `sh-btn` | Sim | Os botões. Ver [Botão](btn.md) |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| Sem modificador | Nota de um lado, botões do outro. Sem nota, os botões ficam no começo da barra | Fim de qualquer formulário |
| `sh-form-actions--start` | Tudo alinhado ao começo | Formulário curto, em coluna alinhada ao texto |
| `sh-form-actions--between` | O grupo ocupa a largura e afasta os botões | Voltar e continuar em formulário de etapas |
| `sh-form-actions--bordered` | Campo de cor com respiro, sem linha | Separar as ações de uma lista longa de campos |
| `sh-form-actions--sticky` | Fica presa no pé da área que rola, com o fundo da página e sombra | Formulário longo |

## Estados

A área não tem estados próprios. Quem muda são os botões: `disabled` enquanto não dá para seguir e `aria-busy="true"` durante o envio, como na ficha [Botão](btn.md). Com `sh-form-actions--sticky`, a área fica presa no pé enquanto a página rola.

## No celular

Abaixo de `30rem` de largura da própria barra, os botões empilham e ocupam a largura toda. A principal, que é a última no código, fica embaixo, na mesma ordem do teclado. A nota fica antes dos botões. A mesma coisa acontece numa coluna estreita no computador.

## Acessibilidade

- O teclado segue a ordem do código: secundárias primeiro, principal por último.
- Com os botões empilhados, a ordem na tela é a do teclado: o foco começa no botão de cima.
- A peça não acrescenta atributo ARIA. Desligado e carregando são estados do [Botão](btn.md).
- Com `sh-form-actions--sticky`, o campo focado para acima da barra. Quem monta confere se o último campo aparece inteiro.

## Regras

- **Sempre:** a ação principal por último dentro de `sh-form-actions__group`.
- **Sempre:**`type="submit"` no botão que envia e `type="button"` nos outros.
- **Nunca:** duas ações principais na mesma barra.
- **Nunca:** a barra como filha direta de um `sh-cluster`: ela precisa de largura própria para se medir.
- **Nunca:** um aviso que aparece logo antes da barra presa ao pé. Ele nasce atrás dela: ponha no topo e leve o foco até lá.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-form-actions-padding` | Respiro em cima e embaixo. Na presa ao pé e na de campo de cor, também dos lados | `var(--sh-space-4)` |

`sh-form-actions--sticky` avança o valor de `--sh-form-actions-padding` para cada lado. Dê a ele o mesmo respiro lateral da área em volta.

A peça não tem atributo próprio nem dispara eventos.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-form-actions` `sh-form-actions--between` `sh-form-actions--bordered` `sh-form-actions--start` `sh-form-actions--sticky` `sh-form-actions__group` `sh-form-actions__note`
