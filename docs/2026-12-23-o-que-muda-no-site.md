# O que muda no site quando esta versão for ao ar · 23/12/2026

Compara a branch `claude/ds-3-site` com o site que está no ar hoje (`main`). O detalhe de cada decisão está em
[2026-12-22-ds3-site.md](2026-12-22-ds3-site.md).

## O que não muda

- Endereços, redirecionamentos, `sitemap.xml` e imagens de compartilhamento. Nos títulos de aba e textos de busca, só mudam o
  travessão, os acentos que faltavam em `/25anos/` e no 404, e a descrição do Acamp's.
- Horários, eventos, capas, cardápio e catálogo: continuam vindo do painel e do banco.
- O pedido da lanchonete, a reserva da livraria e a mensagem de WhatsApp da adoração.
- Chaves Pix, contas, valores, telefones e formulários.
- No painel, a entrada, as permissões e o que é gravado.

## Página por página

| Página | O que a pessoa vai ver | Para testar |
|---|---|---|
| Todas | Letra, cores, ícones e desenhos do Shalom Design System 3. Abre no claro; o escuro é um botão, e a escolha fica lembrada no aparelho. | Trocar claro e escuro e abrir outra página. |
| `/25anos/` | Abertura com a Catedral e o ipê; os eventos do ano num galho florido. **"Encontrar um centro" é o botão principal.** A Reciclagem mostra as turmas de janeiro (lista de espera) e março de 2027 (inscrições abertas). | O botão principal e a lista de turmas. |
| `/asasul/`, `/taguatinga/`, `/santamaria/` | Uma porta que se abre para a foto do centro; a semana em blocos de cor, com a etiqueta "hoje"; cartazes grandes dos eventos. O botão "Comunhão de bens" do topo passa a se chamar "Contribuir". | Horários, um evento, copiar a chave Pix. |
| Os três centros, no celular e no tablet | **O WhatsApp sai de cima do texto e vai para a barra do topo**, sempre à mão. No celular, o claro/escuro passa para dentro do menu. Em telas largas (a partir de 1296 px), o botão verde continua no canto. | Rolar a página inteira no celular. |
| `/santamaria/` | **Uma cena desenhada no lugar da foto que não existe.** Quando alguém puser uma foto pelo painel, ela aparece na porta. | A abertura. |
| Páginas de evento (`/asasul/e/…` e as outras) | Cartaz inteiro ao lado das informações. **Passam a contar visitas no Google Analytics.** | Abrir e compartilhar um evento. |
| `/acamps/` | Varal de luzes, barracas e a frase "o Acamp's 2026.2 já aconteceu, até a próxima!". **Sem inscrição, sem Pix, sem grupos e sem preços**, até a próxima edição. O botão principal leva ao Instagram da Juventude. **Passa a contar visitas.** | Conferir que não há como se inscrever. |
| `/reciclagem/` | Luz de janela na parede, datas enormes e uma mala para marcar o que levar. **A contagem fala de março**, a turma com vagas. **Sai o prazo vencido de 18/12.** | A contagem e a mala. |
| `/adoracao/` | A semana inteira é um vitral: hora com adorador acesa, hora vazia apagada. Tocar num vidro abre a hora e o WhatsApp. | Tocar num vidro apagado, sem enviar a mensagem. |
| `/sh82/…` | Luminárias que acendem quando a lanchonete está aberta. Fechada, o cardápio fica só para leitura. | Abrir durante o horário e fora dele. |
| `/livraria/` | Estante com os livros em pé. Fechada, o catálogo fica só para leitura. | Hoje, sem catálogo, aparece a estante desenhada. |
| `/admin/` | Mesmo painel, com a aparência nova. Data de publicar e retirar por calendário e lista de horas. | Entrar e olhar; o teste com login de verdade ainda não foi feito. |
| Página que não existe | Uma janela com cortina e atalhos para os três centros. | Abrir um endereço errado. |

## Próxima edição, próxima turma

- **Reciclagem:** as datas moram num arquivo só, `js/reciclagens.js`. Mudou lá, muda em `/reciclagem/` e em `/25anos/`. A turma
  que termina sai das duas páginas sozinha. Os textos de busca e de compartilhamento de `reciclagem/index.html` são à parte.
  **Depois de 17/01/2027**, tirar à mão o que fala da lista de espera de janeiro: passo 1, dúvidas e aviso para quem está sem JavaScript.
- **Acamp's:** a inscrição está guardada no próprio `acamps/index.html`, escondida. Para reabrir: trocar preços, links e textos
  ali e as duas datas em `acamps/js/main.js`. Com data no futuro, o convite e a contagem voltam sozinhos.

## Vitral mais aceso com mais adoradores

A página já aceita os dois formatos de `capela_adoracao_vagas` e se ajusta sozinha. Sem mudança no banco, fica como hoje.

O formato novo é o de hoje com **um campo a mais em cada item de `horas`**:

```json
{
  "hoje": "2026-12-23",
  "contatos": { "assumir": "61900000000", "ajuda": "61900000000" },
  "horas": [
    { "dia_semana": 1, "hora": 6,  "tipo": "normal", "tem_adorador": true,  "pessoas": 2 },
    { "dia_semana": 1, "hora": 7,  "tipo": "normal", "tem_adorador": true,  "pessoas": 1 },
    { "dia_semana": 1, "hora": 13, "tipo": "normal", "tem_adorador": false, "pessoas": 0 },
    { "dia_semana": 0, "hora": 11, "tipo": "missa",  "tem_adorador": null,  "pessoas": null }
  ]
}
```

- `pessoas`: número inteiro, sem nomes. É **quantos adoradores a hora tem na semana mais vazia do mês** (semanas 1 a 5), com os
  compromissos que valem hoje. Assim `tem_adorador` é o mesmo que `pessoas >= 1`, e os dois nunca se contradizem.
- `pessoas` é `null` quando `tipo` é `missa` ou `recolhido`, como já acontece com `tem_adorador`.
- `dia_semana`: 0 é domingo e 6 é sábado. `hora`: de 6 a 21. Os outros campos ficam como estão.
- Na tela: 0 apagado, 1 meia-luz, 2 ou mais aceso. A legenda ganha "Uma pessoa" e "Duas ou mais pessoas".

Conta sugerida para a função, ao lado de `tem_adorador` (não testada no banco):

```sql
'pessoas', case when e.tipo is null then (
  select min(s.n)::int from (
    select count(c.id) as n
    from generate_series(1, 5) w
    left join capela.adoracao_compromissos c
      on c.dia_semana = ds and c.hora = h
     and c.inicio <= public.portal_agenda_today()
     and (c.fim is null or c.fim >= public.portal_agenda_today())
     and (c.semanas is null or w = any(c.semanas))
    group by w) s) end
```

## Fica para o João conferir

- **Telefone da Reciclagem.** São dois na mesma página, e já é assim no ar. Em "Fale com a equipe", o WhatsApp é **(61) 98133-7928**,
  "Com Denise Reis". No rodapé, "Fale conosco" é **(61) 98264-4432**, o mesmo número do rodapé de `/25anos/` e da página que não existe.
- **No painel:** Missa Dominical da Asa Sul (cartaz 11h15, horário 17h), "Vinde e Vede" com datas de outubro e novembro, e a foto
  da fachada de Taguatinga.
- **Capela Kyrios:** o pacote do design system leva o arquivo `ds/v3/assets/brand/kyrios/logo.svg` para a internet. Nenhuma página
  o usa, e é o mesmo desenho que `/adoracao/` já publica hoje. O ok do responsável pelo logotipo continua pendente.
