# Selo (sh-badge)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Diz em uma palavra o estado de um item: Pago, Esperando, Novo. Informa e não se toca.

Família: Conteúdo. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/badge.html`.

## Exemplo para copiar

```html
<ul class="sh-stack" role="list">
  <li class="sh-cluster"><span>Marta Lima, retiro de casais</span> <span class="sh-badge sh-badge--success"><span class="sh-badge__dot" aria-hidden="true"></span>Pago</span></li>
  <li class="sh-cluster"><span>Davi Rocha, retiro de casais</span> <span class="sh-badge sh-badge--warning"><span class="sh-badge__dot" aria-hidden="true"></span>Esperando</span></li>
  <li class="sh-cluster"><span>Lia Teles, retiro de casais</span> <span class="sh-badge sh-badge--danger"><span class="sh-badge__dot" aria-hidden="true"></span>Cancelado</span></li>
</ul>
```

## Quando usar

### Use quando

- Uma palavra diz o estado de um item: inscrição, pagamento, pedido da livraria.
- Um número de novidades acompanha um item do menu.

### Prefira outra peça quando

- A pessoa toca para filtrar: [Filtro em pílula](chip.md).
- A mensagem tem uma frase e pede atenção: [Aviso](alert.md).
- O dado principal é o número: [Número](stat.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-badge` | Sim | O selo. É sempre `<span>`, com o texto direto dentro |
| `sh-badge__dot` | Não | Um ponto na cor do texto, antes da palavra. É enfeite e leva `aria-hidden="true"` |

## Variantes

| Classe | Cor | Quando usar |
|---|---|---|
| `sh-badge--neutral` | Sem tom | Rascunho, arquivado |
| `sh-badge--brand` | Marca | Categoria e contagem |
| `sh-badge--accent` | Destaque | Chamar para algo, como últimas vagas |
| `sh-badge--success` | Sucesso | Pago, confirmado, em dia |
| `sh-badge--warning` | Atenção | Esperando, pendente, falta enviar |
| `sh-badge--danger` | Perigo | Cancelado, vencido |
| `sh-badge--info` | Informação | Novo, em análise, em conferência |

| Classe | Como é | Quando usar |
|---|---|---|
| Sem classe de preenchimento | Fundo suave | O padrão |
| `sh-badge--solid` | Fundo cheio | O único estado que precisa saltar na tela |
| `sh-badge--outline` | Só o contorno | Evite: cor de fundo é o padrão da casa |

| Classe | O que muda |
|---|---|
| `sh-badge--sm` | Texto menor e menos respiro dos lados. Para tabela, menu e linha densa |

## Estados

O Selo não muda sozinho e não se toca. O estado é a palavra escrita nele: quando a situação muda, troque a palavra e a variante juntas.

## No celular

- O texto do selo não quebra em duas linhas. Use uma ou duas palavras.
- Ao lado de um nome, ponha o par em `sh-cluster` para o selo descer inteiro quando faltar espaço.

## Acessibilidade

- O estado é sempre escrito. A cor e o ponto só reforçam.
- O selo não recebe foco nem clique.
- O texto precisa fazer sentido lido sozinho. Num selo de número, complete com texto escondido: `3<span class="sh-visually-hidden"> novos</span>`.
- Se o estado muda com a tela aberta, anuncie por fora com [Aviso passageiro](toast.md) ou numa área com `role="status"`.

## Regras

- **Sempre:** a palavra do estado. Um ponto colorido sozinho não diz nada.
- **Sempre:** a mesma cor para o mesmo estado em todo o sistema.
- **Nunca:** selo clicável, em `<button>` ou `<a>`.
- **Nunca:** frase dentro do selo. São uma a três palavras: “Em uso”, “3 vagas livres”. “Livre até as 18h” vai na linha de apoio da [Lista](list.md), e o selo diz “Livre”.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-badge-bg` | Fundo | `var(--sh-surface-sunken)` |
| `--sh-badge-fg` | Cor do texto | `var(--sh-text-default)` |
| `--sh-badge-border` | Cor do contorno | `transparent` |
| `--sh-badge-line` | Cor do contorno na variante de contorno | A do tom; sem tom, `var(--sh-border-strong)` |
| `--sh-badge-font-size` | Tamanho do texto | `var(--sh-font-size-sm)` |
| `--sh-badge-padding-inline` | Respiro dos lados | `var(--sh-space-3)` |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-badge` `sh-badge--accent` `sh-badge--brand` `sh-badge--danger` `sh-badge--info` `sh-badge--neutral` `sh-badge--outline` `sh-badge--sm` `sh-badge--solid` `sh-badge--success` `sh-badge--warning` `sh-badge__dot`
