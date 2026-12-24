# Shalom DS: leia primeiro

Você vai criar ou mudar uma tela do Shalom. Este sistema já tem as peças, as cores, as letras, os ícones e as ilustrações. O seu trabalho é **montar com o que existe**, não desenhar de novo. A exceção é a ilustração: cada situação nova pede a sua cena, criada ou adaptada (regra R39).

## O caminho

1. **Entenda a tela.** Quem usa, o que a pessoa vem fazer, qual é a informação mais importante.
2. **Escolha o modelo** em `ESCOLHA.md` e copie o arquivo dele, que está em `telas/`. São treze telas inteiras, prontas para trocar o conteúdo. Troque tudo: se a data do alto muda, mudam também os dias dos blocos, os textos das janelas e o que o script escreve. Melhor ainda: tire todos de uma data só, como em `telas/agenda.html`. Não comece de página em branco. Onde salvar está em "Onde a página mora".
3. **Escolha as peças** pela tabela "Se… use…" do mesmo arquivo.
4. **Abra a ficha de cada peça** em `componentes/<peça>.md`. Copie o exemplo inteiro e troque o conteúdo. A lista no fim da ficha traz todas as classes que existem.
5. **Para cor, espaço, raio e tempo, use só o que está em `TOKENS.md`.** Para ícone, cena e tema, `ICONES-E-CENAS.md`.
6. **Escreva o texto** pela `ESCRITA.md`: botão com verbo, erro que diz o que fazer, nada de jargão.
7. **Confira** com `node _shalom-ds/conferir.mjs <arquivo>` até dar zero erro. Leia cada aviso e corrija ou diga por que fica.
8. **Veja a tela** com `node _shalom-ds/ver.mjs <arquivo.html>` ou, com o projeto no ar, `node _shalom-ds/ver.mjs http://localhost:…/rota`. O conferidor lê o código; este abre a página no Chrome em 320, 390, 768, 1024 e 1440, no claro e no escuro, abre cada janela, mede (sobra lateral, texto em cima do desenho, palavra partida, vão na grade, blocos vizinhos da mesma cor, alvo pequeno, erro de script) e salva as imagens. Corrija até não sobrar problema.
9. **Abra as imagens e olhe**, uma a uma, com a ferramenta de leitura. Faz parte da tarefa: "nenhum problema medido" não quer dizer pronto. A medida não vê tudo: hierarquia, texto que contradiz o dado, título que quebrou feio. Conte com uma rodada de correção: a primeira versão quase nunca está pronta.
10. **Use a tela** como a pessoa usaria: envie vazio, com erro e certo; toque duas vezes no mesmo botão; desfaça; volte. O `ver.mjs` faz os gestos por você com `--passo` (exemplo logo abaixo). Veja também a lista vazia e a lista cheia.

### Ver e usar a tela, na prática

```
node _shalom-ds/ver.mjs pagina.html
node _shalom-ds/ver.mjs --saida=telas-prontas pagina.html
node _shalom-ds/ver.mjs --passo="tocar Enviar pedido" --passo="escrever Seu nome = Joana Prado" --passo="tocar Enviar pedido" pagina.html
node _shalom-ds/ver.mjs --passo="tocar Dia" --passo="tocar 30 de dezembro" --passo="tocar Começa às" --passo="tocar 19h30" pagina.html
```

- **Não precisa de servidor, e rodar isto não conta como subir um.** Ele se vira sozinho, só neste computador, e fecha tudo ao terminar. Parte da pasta em que você rodou e acha `/ds/v3/` em `public/`, na raiz ou no próprio sistema. Rode da raiz do projeto.
- **As imagens** ficam numa pasta temporária, e o caminho de cada uma sai no fim. `--saida=pasta` escolhe outra.
- **Os passos** são `tocar`, `tocar duas vezes`, `escrever <rótulo> = <texto>`, `arquivo <#id> = <caminho>`, `tecla <Escape, Enter ou Tab>`, `rolar <fim ou topo>` e `esperar <ms>`. Depois de cada um ele diz onde está o foco, que janela abriu e que erro ou aviso está à vista. Avisa também quando dois avisos ficam empilhados, quando o toque não chega ao botão, quando o aviso nasce fora da vista ou atrás de uma barra, quando a lista sai do lugar e quando o foco se perde. Janela que o script preenche sai vazia na foto geral: para vê-la cheia, use `tocar <o botão que abre>`.
- **Um `--passo` para cada ação que o pedido cita.** O pedido fala em reservar e cancelar? Os dois entram na rodada, até o fim: abrir, confirmar, ver o que mudou. A última linha da saída diz em que botão ninguém tocou.
- **Em tela que envia ou marca**, rode pelo menos três vezes: enviar vazio; corrigir e enviar; repetir o gesto com `tocar duas vezes`. Em página que só informa, os passos não fazem falta.
- **Nomes iguais:** `tocar Cancelar` pega o primeiro da tela. Para outro, use o nome inteiro (`tocar Cancelar Ensaio do coral`) ou o `#id`.

Os arquivos são longos para o terminal, que corta a saída no meio. Abra cada um pela ferramenta de leitura, inteiro.

A tela já existe e carrega `/ds/v2/`? Leia `MIGRACAO.md` antes. Ela muda inteira ou fica como está.

## O que nunca fazer

- Inventar classe, variante, token ou ícone. Se o nome não está no catálogo, ele não existe.
- Escrever cor, sombra, raio, fonte ou tempo à mão.
- Reescrever o estilo de uma peça com `.sh-*` no CSS da página. A única saída é para contornar um defeito da própria peça: dentro de `@layer sh.overrides`, com comentário e data, e avisando no `FALTA NO DS`.
- Trazer outra biblioteca de peças, de ícones ou de fontes.
- Editar a pasta `ds/` do projeto: ela é uma cópia gerada.

## Quando faltar alguma coisa

Pare e avise, sem criar uma parecida. Use este formato:

```
FALTA NO DS: <o que falta, em poucas palavras>
Onde: <a tela>
O que tentei: <as peças que testei>
Por que não serviu: <o motivo>
```

## Onde a página mora

| O projeto é | A página fica em | Para ver no navegador |
|---|---|---|
| Site de páginas HTML | A pasta que vai ao ar, a mesma que tem `ds/v3/`. Costuma ser `public/` | O endereço local do projeto |
| React com Vite | Um componente em `src/`, com a rota dele. O CSS e os scripts ficam no `index.html` | `http://localhost:…/rota` |
| Uma conversa, sem acesso ao projeto | Um arquivo só. Diga a quem pediu para salvar em `public/` | Fora de um projeto com `ds/v3/`, abre sem estilo. É esperado |

Os endereços do sistema começam com `/ds/v3/`, com barra na frente. Por isso a página aberta com dois cliques, direto da pasta, aparece sem estilo: abra pelo endereço local ou pelo `ver.mjs`.

## O esqueleto de toda página

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>Nome da página · Shalom Brasília</title>
  <link rel="stylesheet" href="/ds/v3/shalom-ds.css">
</head>
<body>
  <a class="sh-skip-link" href="#conteudo">Ir para o conteúdo</a>
  <header class="sh-page__head sh-page__head--public">
    <div class="sh-page__intro">
      <h1 class="sh-display-sm">Nome da página</h1>
      <p class="sh-caption">Uma linha de contexto.</p>
    </div>
  </header>
  <main id="conteudo" class="sh-page sh-page--public">
    <p>O conteúdo.</p>
  </main>
  <script src="/ds/v3/js/shalom-ds.js" defer></script>
  <script src="/ds/v3/js/shalom-ds-icons.js" defer></script>
</body>
</html>
```

Este é o esqueleto de uma página aberta. Num sistema com menu, a página fica dentro da casca (`sh-app-shell`): copie de `telas/inicio.html`, que já traz o menu do computador e a barra do celular.

A margem, a largura e a distância entre os blocos vêm de `sh-page`. Cada peça interativa tem o seu script, e a ficha diz qual. Quem já sabe os scripts da tela-modelo só acrescenta o que faltar, pela tabela abaixo. A pomba e os logotipos entram com `data-sh-brand`, e os ícones com `data-sh-icon`: nunca cole o desenho no HTML.

### Texto

| Classe | Para quê |
|---|---|
| `sh-display-sm` | O título da página aberta ao público. Um por tela |
| `sh-display-md` | O mesmo título, quando a abertura é um bloco cheio com ilustração ao lado |
| `sh-heading-1` a `sh-heading-4` | Título de página de trabalho e de seção, do maior ao menor |
| `sh-title-lg` `sh-title` `sh-title-sm` | Título curto dentro de um painel ou de um item |
| `sh-body-lg` `sh-body` `sh-body-sm` | Texto de leitura: abertura, padrão e espaço apertado |
| `sh-caption` | Legenda e linha de contexto |
| `sh-eyebrow` | Chamada em maiúsculas acima do título, até quatro palavras |
| `sh-quote` | A Palavra e a oração. Só ali |

A classe dá o tamanho, e a etiqueta (`<h1>` a `<h4>`) dá a ordem. Dentro de uma peça, use o título da própria peça, como `sh-tile__title`.

### Scripts

Cada script liga os seus atributos. Sem ele, o atributo não faz nada e nenhum erro aparece.

| Script em `/ds/v3/js/` | Liga |
|---|---|
| `shalom-ds.js` | Fechar aviso, contador de caracteres, trava do toque duplo. Vai em toda página |
| `shalom-ds-icons.js` | `data-sh-icon` e `data-sh-brand`. Vai em toda página |
| `shalom-ds-surface.js` | Janela, folha e painel ancorado: `data-sh-open`, `data-sh-close`. Copiar texto |
| `shalom-ds-navigation.js` | Gaveta, menu suspenso e abas |
| `shalom-ds-admin.js` | Menu da casca: `data-sh-shell-menu` e `data-sh-shell-collapse` |
| `shalom-ds-form.js` | Seleção, busca, envio de arquivo, quantidade |
| `shalom-ds-feedback.js` | Tempo do aviso passageiro |
| `shalom-ds-data.js` | Calendário |
| `shalom-ds-expressive.js` | Botão de tema (`data-sh-theme-toggle`), luz, onda, leque, stories |
| `shalom-ds-scene.js` | A cena viva: `data-sh-viva` em `sh-scene`. Chega em peças, mexe de leve com o mouse e, parada, é o desenho inteiro |
| `shalom-ds-chapel.js` | Vitral e ramo de oliveira |
| `shalom-ds-extras.js` | Contagem para uma data, carrossel, compartilhar |
| `shalom-ds-integrations.js` | Mapa, conteúdo externo, barra do carrinho |

Todos entram com `defer`, no fim do `<body>`. O script da sua tela vem depois deles, em arquivo próprio e também com `defer`. Escrito dentro da página, `defer` não vale: ponha o código dentro de `document.addEventListener('DOMContentLoaded', …)`, ou ele roda antes de as peças existirem.

O tema de um evento entra com `data-sh-theme` no `<html>` e a folha do tema depois da principal. O CSS da página vem por último e só arruma posição: nunca cor, raio ou letra.

## Em React

As mesmas classes, em `className`. Não existe pacote de componentes React: a marcação da ficha é o contrato. Se a mesma marcação aparece em três lugares, faça um componente do projeto que devolva exatamente ela.

- **CSS e scripts** entram no `index.html`, com `<link>` e `<script defer>`. Nunca por `import`. O que o React põe na tela depois se monta sozinho. O conferidor sabe que o `<main>` e o `<h1>` nascem no componente: não precisa de exceção no `index.html`.
- **Tipos:** `/ds/v3/js/shalom-ds.d.ts` descreve `window.ShalomSurface` e as outras funções.
- **Ícone:** `<i data-sh-icon="agenda" />`. Trocar o nome troca o desenho.
- **Atributo sem valor** leva aspas vazias: `data-sh-select=""`, `data-sh-glow=""`.
- **Campo, busca e quantidade:** `value` com `onChange`, como em qualquer formulário.
- **Seleção:** `value` com `onInput` no `<input type="hidden">`. O React não chama `onChange` em campo escondido. As opções podem chegar depois.
- **Abas:** `aria-selected` e `hidden` pelo estado, e a troca no `onClick`. As setas do teclado também disparam o clique.
- **Janela, Folha e Gaveta:** deixe o elemento sempre na tela e mude só o conteúdo. Abra com `data-sh-open="#id"` ou `window.ShalomSurface.open('#id')`. Se ele entra e sai com o estado, fecha sem devolver o foco. Quando o botão que abriu some depois do envio, diga para onde o foco vai: `window.ShalomSurface.close('#id', { focus: '#mes-12' })`.
- **Aviso passageiro:** a região fica fora do `<main>` e de qualquer janela, sempre na tela, e a lista vem do estado. Dê `key` própria a cada aviso.
- **Eventos do sistema** (`sh:vitral-select`, `sh:tabs-change` e os outros da ficha): `ref` com `addEventListener` dentro de `useEffect`. O React não tem `onSh…`.

```tsx
<div className="sh-field sh-field--required">
  <label className="sh-field__label" htmlFor="celula">Sua célula</label>
  <div className="sh-select" data-sh-select="" data-sh-placeholder="Escolha a célula">
    <input type="hidden" id="celula" name="celula" value={celula} required
      aria-describedby="celula-erro" onInput={(e) => setCelula(e.currentTarget.value)} />
    {celulas.map((c) => <div key={c.id} data-sh-option="" data-sh-value={c.id}>{c.nome}</div>)}
  </div>
  <p className="sh-field__error" id="celula-erro" aria-live="polite">{erro}</p>
</div>
```

## Todo formulário se confere sozinho

`<form data-sh-form data-sh-summary="O aviso ainda não foi publicado">` confere os campos, escreve cada erro no lugar, monta o resumo com os links, leva o foco e apaga o erro quando a pessoa corrige. **Não escreva essa parte.** O `submit` só chega ao seu script quando está tudo certo. A ficha é `componentes/field.md`.

- **A frase do erro** fica em `data-sh-error`, no controle ou no `sh-fieldset`.
- **Campo que só vale às vezes:** `data-sh-when="contato=sim"` na moldura.
- **Regra que é só da sua tela**, como horário ocupado: `ShalomDSForm.rule(form, 'comeca', (v) => frase ou '')`.
- **Dia e hora** são `sh-date` e `data-sh-hours`, da ficha `componentes/date.md`. Tudo o que se marca para a frente leva `data-sh-min="hoje"` no dia e `data-sh-day="#dia"` na hora: assim ninguém marca o que já passou.
- **Até três campos** cabem numa Janela, com `method="dialog"`. Passou disso, é uma página, como `telas/reserva.html`.
- **Quem está dentro do sistema** usa `telas/reserva.html`, com o menu. **Quem vem de fora** usa `telas/pedido.html`, sem menu.
- **Prévia e confirmação** mostram `ShalomDSForm.text(form)`: os mesmos nomes dos campos, como a pessoa leu ("Salão", "Terça, 12 de janeiro", "19h30"). Para enviar, `ShalomDSForm.values(form)`. Não traduza os valores à mão.
- **Ver antes de publicar:** o botão do formulário se chama "Ver como fica" e abre uma Janela com a prévia. Quem publica é o botão da Janela. A frase do fim muda com a escolha: "Aviso publicado" ou "Aviso marcado para sexta, 9h".
- **Lista e registro são dois arquivos.** A lista tem o botão que leva ao registro, e o registro volta para ela, como `telas/agenda.html` e `telas/reserva.html`. Só junte numa tela quando o registro tem até três campos: aí ele é uma Janela da própria lista.
- **Em React**, `onSubmit` também só chega quando está certo. Deixe o `sh-field__error` vazio: quem escreve nele é o sistema.

## Quando o mesmo gesto se repete

Fazer chamada, conferir quem chegou, montar a escala, marcar uma lista: a pessoa toca vinte vezes seguidas, em pé, no celular.

**Copie a tela inteira, com o script: `telas/chamada.html` para marcar uma lista, `telas/escala.html` para preencher vagas.** As duas já cumprem tudo o que está abaixo. Troque os nomes e o que se marca. As regras valem para qualquer linha que muda com um toque:

- **O toque duplo já está resolvido**, com `shalom-ds.js` na página. Se o botão muda de nome ("Tirar" vira "Escolher") ou outra coisa aparece embaixo do dedo, o segundo toque é ignorado. Não escreva essa trava. Só o botão que mantém o nome e soma o que faz, como Desfazer e Continuar, leva `data-sh-once`. Em teste automático, que clica mais rápido que gente, ponha `data-sh-double-tap="allow"` no `<html>`.
- **A linha não muda de altura nem sai do lugar** ao ser marcada. Linha vaga e linha ocupada têm o mesmo botão, do mesmo tamanho, no mesmo lado. Se a lista filtra "Faltam", a linha some só quando a pessoa troca o filtro ou depois do aviso.
- **Depois de desfazer na própria linha, o foco volta para ela**, sem rolar: `linha.focus({ preventScroll: true })`. Com o Desfazer na barra do pé, o foco fica nele, para desfazer de novo, e a frase ao lado diz o nome e o lugar.
- **A linha inteira marca.** Na Lista, o nome é o `<label>` da caixa: `<input class="sh-list__select" id="p-ana">` e `<label class="sh-list__title" for="p-ana">`.
- **A contagem fica à vista** enquanto a pessoa rola: "Presentes: 9 de 12" na `sh-form-actions__note`, dentro de `sh-form-actions sh-form-actions--sticky`, ao lado do botão de concluir.
- **O que foi incluído na hora também sai.** Visitante digitado errado tem um botão de remover na própria linha.
- **Concluir muda a tela.** O aviso passageiro some, e a pessoa precisa ver que terminou: um Aviso (`sh-alert--success`) aparece no topo com o que foi salvo, o foco vai ao título dele, a lista trava e o botão vira "Corrigir a presença". Perto do botão, a barra do pé cobriria o aviso.
- **Contagem, lista e aviso saem do mesmo dado**, numa função só, chamada a cada toque. Escritos em lugares diferentes, um dia eles discordam.
- **Nada aparece no meio nem no alto da lista durante os gestos**: o aviso empurra as linhas, e o toque seguinte cai em outra pessoa. O último gesto ("Saiu Bento Farias, segunda de manhã.") e o Desfazer ficam na barra do pé, que não sai do lugar, como em `telas/escala.html`. Numa linha só, o próprio botão desfaz, como o visitante em `telas/chamada.html`.
- **O botão tocado continua existindo.** Mude o texto dele em vez de apagar e desenhar de novo, e use `aria-disabled="true"` no lugar de `disabled`. Assim o foco não se perde.
- **Desfazer também passa pelas regras da tela.** O livro devolvido já saiu com outra pessoa? O Desfazer não pode emprestá-lo de novo: diga "Este livro já saiu com Davi Prado" e não desfaça.
- **Tela que mostra a hora** (o que está livre agora, o que atrasou) se atualiza sozinha, sem tirar o foco de ninguém, como em `telas/agenda.html`. Janela aberta não para o relógio: o botão que confirma olha a situação de novo antes de agir.
- **Excluir de vez** pede uma Janela de confirmação. O aviso com desfazer não basta: o gesto seguinte o substitui.

A tela é estreita e de uma tarefa só: `sh-page sh-page--narrow` no `<main>` e um `sh-page__head` antes dele, sem casca. Numa escala com vagas, a página ocupa a largura toda: cada dia é um Painel numa `sh-grid`, cada vaga é uma linha, e escolher alguém abre uma Folha (`sh-sheet`) com os nomes. Só diga que a pessoa está livre se a tela tiver esse dado.

## Quando uma linha está aberta

Semana e dia, conversa e mensagem, item e detalhe na mesma tela: a linha aberta leva `data-state="selected"`, `aria-current="true"` no link ou no título e uma palavra que diga isso ("aberto", "hoje"). A cor do fundo sozinha não conta. Ao trocar de linha, o foco vai para o título do trecho que mudou.

## Quem manda em caso de dúvida

O que João Roque pedir na conversa, depois `REGRAS.md`, depois a ficha da peça, depois o modelo de tela. Se dois deles discordarem, avise em vez de escolher sozinho.

## O que você inventou

Horário, prazo, regra de participação, quem lê um dado e o que a missão promete não são texto de tela: são decisão de alguém. Se o pedido não trouxe, escreva um exemplo e entregue junto a lista do que precisa ser confirmado, e por qual área.

## O que dizer na entrega

- **O que a tela ainda não faz.** Sem servidor, "Presença salva" é encenação. Mantenha no script o comentário "Aqui entra o envio ao servidor", com o que mostrar se falhar, e diga isso com todas as letras.
- **Os endereços que você não sabe.** O modelo traz links como "Início". Troque pela rota de verdade; se a tela ainda está sozinha, deixe `href="#"` e avise para onde ele deve ir. Não invente rota: um endereço que não existe parece pronto e quebra no primeiro toque.
- **O que foi conferido:** a última saída do `conferir.mjs` e do `ver.mjs`, os gestos que você repetiu com `--passo`, as imagens que abriu e as fichas que leu. O que ficou sem ver, diga também.
- **A lista de decisões** da seção acima, e o `FALTA NO DS`, se houve.
