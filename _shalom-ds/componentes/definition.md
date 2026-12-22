# Ficha de dados (sh-definition)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Mostra dados curtos em pares de nome e valor: data, local, vagas, valor. Serve para resumir um retiro, uma célula ou uma inscrição.

Família: Conteúdo. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/definition.html`.

## Exemplo para copiar

```html
<dl class="sh-definition">
  <div class="sh-definition__item">
    <dt>Data</dt>
    <dd><time datetime="2027-02-06">6 de fevereiro de 2027</time></dd>
  </div>
  <div class="sh-definition__item">
    <dt>Local</dt>
    <dd>Chácara Santa Clara</dd>
  </div>
  <div class="sh-definition__item">
    <dt>Vagas</dt>
    <dd>18 de 60</dd>
  </div>
  <div class="sh-definition__item">
    <dt>Valor</dt>
    <dd>R$ 120,00 no PIX</dd>
  </div>
</dl>
```

## Quando usar

### Use quando

- São os dados de um item só: um evento, uma pessoa, um pedido.
- Cada dado tem um nome curto e um valor curto.

### Prefira outra peça quando

- Há vários itens com os mesmos dados, para comparar: [Tabela](table.md).
- Um número é o destaque da tela: [Número](stat.md).
- Cada linha tem ações: [Lista](list.md).
- São itens e total de um pedido: [Resumo do pedido](summary.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-definition` | Sim | A ficha. É um `<dl>` |
| `sh-definition__item` | Sim | Um `<div>` que junta o nome e o valor. Sem ele, os dois se separam |
| `<dt>` | Sim | O nome do dado. Sai pequeno e em maiúsculas |
| `<dd>` | Sim | O valor. Pode haver mais de um. Telefone, e-mail e endereço vão num link, que já tem altura para o dedo |

## Variantes

| Classe ou ajuste | O que muda | Quando usar |
|---|---|---|
| Sem variante | Grade com o nome em cima do valor. As colunas se ajustam ao espaço | O uso comum |
| `sh-definition--inline` | Nome e valor lado a lado, e os pares correm em linha | Dois ou três dados curtos, num cartão ou perto de um título |
| `--sh-definition-min` | Largura mínima de cada coluna | Valores bem curtos, que podem ficar mais juntos |

```html
<dl class="sh-definition sh-definition--inline">
  <div class="sh-definition__item">
    <dt>Célula</dt>
    <dd>São José</dd>
  </div>
  <div class="sh-definition__item">
    <dt>Dia</dt>
    <dd>Quinta, 20h</dd>
  </div>
  <div class="sh-definition__item">
    <dt>Coordena</dt>
    <dd>Marina Alves</dd>
  </div>
</dl>
```

## Estados

A ficha não tem estados: é só leitura. Só os links dentro dela recebem foco e toque: telefone, e-mail e endereço sempre são link.

| Situação | Como montar | O que acontece |
|---|---|---|
| Mais de um valor | Vários `<dd>` depois do mesmo `<dt>` | Os valores se empilham com um pequeno espaço |
| Valor que falta | Escreva “Não informado” no `<dd>` | A pessoa sabe que o dado não existe |

## No celular

A grade perde colunas conforme o espaço, até ficar em uma. Não precisa de ajuste. Na variante em linha, os pares passam para a linha de baixo.

## Acessibilidade

- Use `<dl>`, `<dt>` e `<dd>`. O nome de cada dado fica sempre visível.
- A ficha não tem título próprio. Ponha um título antes quando a tela tiver mais de um assunto.
- A ordem de leitura é a do código, a mesma que aparece na tela.
- Data num `<time>` com `datetime`.

## Regras

- **Sempre:** cada par dentro de um `sh-definition__item`.
- **Sempre:** a unidade junto do valor, como “R$” ou “vagas”.
- **Nunca:**`<dd>` vazio ou só com um traço.
- **Nunca:** texto longo num valor. Use o [Texto corrido](prose.md).

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-definition-min` | Largura mínima de cada coluna da grade | `12rem` |

A peça não tem script, atributos nem eventos.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-definition` `sh-definition--inline` `sh-definition__item`
