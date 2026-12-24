# Regras de uso do Shalom DS

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

São 40. Valem para pessoa e para IA, em qualquer página, sistema ou protótipo do Shalom. As marcadas com **automática** são cobradas por `node _shalom-ds/conferir.mjs`; as outras dependem do seu olho.

## Antes de tudo

### R01 · Use só peças que existem

Toda classe `sh-*` da página precisa existir no catálogo. Não invente nome, variante nem elemento. Classe inventada não tem estilo, e a tela quebra sem dar erro. **Automática.**

- Errado: `<button class="sh-button sh-button--blue">Salvar</button>`
- Certo: `<button type="button" class="sh-btn sh-btn--primary"><span class="sh-btn__label">Salvar presença</span></button>`

### R02 · Faltou uma peça? Pare e avise

Se nenhuma peça resolve, não crie uma parecida. Monte com as que existem ou escreva o que falta, onde e por quê, e espere a decisão. Uma exceção local vira um segundo sistema em poucas semanas.

- Errado: `Criar .card-especial com CSS próprio.`
- Certo: `FALTA NO DS: cartão com mapa embutido. Onde: página do centro. O que tentei: sh-card com sh-map. Por que não serviu: …`

### R03 · Não reescreva o estilo de uma peça

O CSS da página não tem seletor `.sh-*`. Para ajustar, use os ajustes `--sh-*` que a ficha da peça lista. A única saída é contornar um defeito da peça: dentro de `@layer sh.overrides`, com comentário e data, e avisando para o conserto ir para o sistema. A próxima versão do sistema quebraria a página. **Automática.**

- Errado: `.sh-tile { padding: 40px; }`
- Certo: `<article class="sh-tile" style="--sh-tile-padding: var(--sh-space-8)">`

### R04 · Carregue na ordem certa e da mesma versão

Primeiro `/ds/v3/shalom-ds.css`, depois o tema do evento, se houver, e por último o CSS da página. No fim do `<body>`, os scripts das peças que a tela usa: a ficha de cada peça diz qual. A pasta `ds/` é gerada: nunca edite nada nela. A ordem das camadas depende disso. Sem o script, a peça aparece mas não responde. A edição em `ds/` some na próxima atualização. **Automática.**

- Errado: `<link rel="stylesheet" href="pagina.css"><link rel="stylesheet" href="/ds/v3/shalom-ds.css">`
- Certo: `<link rel="stylesheet" href="/ds/v3/shalom-ds.css"><link rel="stylesheet" href="pagina.css">`

## Cor

### R05 · Cor só por papel

Nenhuma cor escrita à mão: nem hex, nem rgb, nem hsl, nem nome de cor. Use o token do papel, como `--sh-text-muted` ou `--sh-surface-default`. É o que faz a página acompanhar o tema do evento e o modo escuro. **Automática.**

- Errado: `color: #142f53;`
- Certo: `color: var(--sh-text-strong);`

### R06 · Nunca use a rampa direto

Tokens de rampa (`--sh-navy-700`, `--sh-ember-500`, `--sh-neutral-600`, `--sh-success-700` e parecidos) são matéria-prima dos papéis. Página e componente não leem rampa. A rampa não muda com o tema nem com o escuro. **Automática.**

- Errado: `background: var(--sh-navy-700);`
- Certo: `background: var(--sh-action-primary-bg);`

### R07 · Use só tokens que existem

Todo `var(--sh-…)` precisa estar no catálogo. Token com nome plausível, mas inexistente, vira valor vazio. O navegador ignora a linha sem avisar. **Automática.**

- Errado: `color: var(--sh-color-primary);`
- Certo: `color: var(--sh-text-brand);`

### R08 · Cor separa, contorno não

Blocos vizinhos se separam pela cor do campo. Contorno só em campo de formulário e caixa de marcar; linha fina só entre linhas de tabela ou lista. Muitas bordas deixam a tela dura. Foi a queixa que deu origem à versão 3. **Automática.**

- Errado: `.bloco { border: 1px solid var(--sh-border-default); }`
- Certo: `<div class="sh-tile sh-tile--cool">…</div>`

### R09 · Sem faixa colorida de um lado só

Nada de borda, traço ou barra em um único lado para destacar aviso, citação, cartão ou item ativo. Decisão da marca. O destaque é o campo de cor e o peso da letra. **Automática.**

- Errado: `border-inline-start: 4px solid var(--sh-border-accent);`
- Certo: `<div class="sh-alert sh-alert--info" role="status">…</div>`

### R10 · Tema é um atributo, não um CSS seu

O tema entra por `data-sh-theme` no `<html>` mais o arquivo do tema. Nenhum seletor da página cita `[data-sh-theme]` nem `[data-theme]`. A página abre no claro; escuro é escolha da pessoa. Se a página precisa saber em que tema está, falta um token. **Automática.**

- Errado: `[data-sh-theme="kyrios"] .topo { color: gold; }`
- Certo: `<html lang="pt-BR" data-sh-theme="kyrios">`

## Forma e espaço

### R11 · Todo raio vem com o seu canto

`border-radius: var(--sh-radius-X)` anda junto de `corner-shape: var(--sh-corner-X)`. X é `control`, `field`, `surface`, `media`, `indicator`, `pill` ou `circle`. Nunca `--sh-radius-md` e outros tamanhos brutos. `control` e `pill` são para o que tem uma linha só, como botão e selo. Caixa que pode crescer, como lista, cartão ou campo com botão dentro, usa `surface` ou `media`. O canto squircle é a forma da casa. Sem o par, o canto sai comum. E `control` é uma pílula inteira: numa caixa alta, ela vira um oval. **Automática.**

- Errado: `border-radius: 12px;`
- Certo: `border-radius: var(--sh-radius-surface); corner-shape: var(--sh-corner-surface);`

### R12 · Espaço sai da escala

Margem, respiro e intervalo usam `--sh-space-*`. Para arrumar blocos, use `sh-stack`, `sh-cluster`, `sh-grid` e `sh-container` antes de escrever CSS. O ritmo da página vem da repetição dos mesmos espaços. **Automática.**

- Errado: `margin-top: 13px;`
- Certo: `<div class="sh-stack" style="--sh-stack-gap: var(--sh-space-4)">`

### R13 · Sombra só no que flutua

Menu, janela, folha e aviso passageiro já trazem a sombra deles. Cartão, painel e bloco não têm sombra. Se precisar, use `--sh-shadow-*`, nunca valor próprio. Sombra diz que algo está por cima. Se tudo tem sombra, nada está. **Automática.**

- Errado: `box-shadow: 0 4px 20px rgba(0,0,0,.2);`
- Certo: `box-shadow: var(--sh-shadow-float);`

## Letra e texto

### R14 · Três letras, e nenhuma de fora

Montserrat em tudo. JetBrains Mono em código e número alinhado. Fraunces só na oração: Palavra, citação, Adoração e Vigília. Nunca `font-family` com nome de fonte nem link para Google Fonts. Montserrat é a letra do logotipo, e a Fraunces avisa que é momento de oração. **Automática.**

- Errado: `font-family: 'Poppins', sans-serif;`
- Certo: `<blockquote class="sh-quote">Permanecei em mim</blockquote>`

### R15 · Tamanho de letra vem das classes de texto

Use `sh-display-*`, `sh-heading-*`, `sh-body-*` ou `--sh-font-size-*`. Nada de `font-size` em px. A escala cresce com a tela e respeita o zoom de quem precisa. **Automática.**

- Errado: `font-size: 22px;`
- Certo: `<h2 class="sh-heading-2">Próximos encontros</h2>`

### R16 · O texto diz o que acontece

Botão com verbo e objeto: "Confirmar presença", nunca "OK", "Enviar" ou "Clique aqui". Erro diz o que houve e o que fazer. Português do Brasil, sem travessão no meio da frase e sem emoji. Quem usa pode estar com pressa, no celular ou usando leitor de tela. **Automática.**

- Errado: `Clique aqui`
- Certo: `Ver os horários da Vigília`

## Ícone, ilustração e marca

### R17 · Só os ícones da casa

Ícone entra por `data-sh-icon` com um nome da lista. Nada de Phosphor, Font Awesome, Lucide, Material ou emoji. Não ponha ícone dentro de caixinha colorida. Os ícones foram desenhados para a marca, em duas cores que seguem o tema. **Automática.**

- Errado: `<i class="fa fa-calendar"></i>`
- Certo: `<i data-sh-icon="agenda" data-sh-icon-size="24"></i>`

### R18 · Ilustração em dois tipos

Cena do dia a dia: só cores da marca, sem cor de pele, com a versão de dia e a de noite, dentro de `sh-scene`, com `data-sh-viva` para ela chegar e mexer de leve. Pessoa conhecida (fundadores e santos): maior, pode ter cor, e só onde ela é o assunto. A cena entra inteira e nada passa por cima dela: não encolha nem corte para o texto caber, encurte o texto ou aumente o bloco. A cena acompanha o texto. A pessoa conhecida é o próprio conteúdo. **Automática.**

- Errado: `<img src="celula.webp">`
- Certo: `<div class="sh-scene" data-sh-viva aria-hidden="true"><img class="sh-scene__day" src="/ds/v3/assets/cenas/celula.webp" alt=""><img class="sh-scene__night" src="/ds/v3/assets/cenas/celula-noite.webp" alt=""></div>`

### R39 · Uma ilustração para cada situação

Tela, aviso ou estado novo pede a sua própria cena, que mostra o que acontece ali. Crie a cena, ou adapte uma existente ao assunto, com `scripts/cenas/` do repositório do DS, e diga na entrega. Reutilize igual só quando uma cena de `ICONES-E-CENAS.md` ou do acervo do produto contar exatamente a mesma coisa. Na mesma página, nenhuma cena aparece duas vezes. Sem como desenhar agora, deixe o bloco sem cena e avise: é melhor que uma cena que fala de outra coisa. A cena repetida vira enfeite. A cena certa explica o lugar antes do texto. **Automática.**

- Errado: `A cena da célula na tela de senha, porque já existia.`
- Certo: `Em Recuperar a senha, a pessoa que acha a chave embaixo do vaso.`

### R40 · Toda pessoa tem rosto

Pessoa desenhada tem olhos, sobrancelhas, nariz e boca, no traço da cena `missionarios`: poucas linhas, sem cor de pele, com a expressão do que acontece ali. Vale para toda cena, nova ou adaptada, de dia e de noite. Só fica sem rosto quem está de costas. A cena que vier do gerador sem rosto passa por `scripts/cenas/rosto.py`, do repositório do DS, depois das peças do movimento, e termina em `acender.py` e `chegada.py`, nessa ordem. O rosto acolhe. Sem ele, a pessoa vira boneco.

- Errado: `Uma célula reunida em que ninguém tem olhos nem boca.`
- Certo: `Quem ouve olha para quem fala; quem reza está de olhos fechados.`

### R19 · A pomba e o Kyrios não se mexem

A pomba não gira, não espelha, não é redesenhada nem vira ícone. O ícone do Kyrios aparece inteiro, sem texto, botão ou movimento por cima. São sinais da fé da comunidade, não enfeite.

- Errado: `.sh-dove:hover { rotate: 10deg; }`
- Certo: `Usar sh-dove ou sh-logo como estão.`

## Estrutura da tela

### R20 · Parta de um modelo de tela

Escolha o modelo mais próximo em `_shalom-ds/ESCOLHA.md`, copie e troque o conteúdo. Não comece de página em branco. Casca, ordem dos títulos e versão de celular já estão resolvidas.

- Errado: `Montar o cabeçalho e o menu do zero.`
- Certo: `Copiar o modelo Lista de trabalho e trocar as colunas.`

### R21 · A página tem esqueleto de verdade

`<html lang="pt-BR">`, `<title>`, `viewport`, atalho `sh-skip-link`, um `<main>` e um `<h1>`. Os títulos não pulam nível. Leitor de tela e busca navegam por essa estrutura. **Automática.**

- Errado: `<div class="titulo">Eventos</div>`
- Certo: `<main id="conteudo"><h1 class="sh-display-sm">Eventos</h1>`

### R22 · Um bloco cheio, outros pequenos

Cada dobra tem um só bloco de destaque, o maior, com ilustração. Outra ilustração só cabe em bloco largo (`sh-tile--wide`) ou noturno (`sh-tile--deep`), sempre menor que a do destaque. Bloco de uma casa mostra ícone, nome e um dado. Um trilho de cartões ilustrados é uma seção à parte, com título. Dois blocos vizinhos não levam a mesma cor. A grade fecha: nenhuma casa vazia em nenhuma largura. Tudo igual cansa, e tudo cheio também.

- Errado: `Seis blocos do mesmo tamanho, todos com ilustração.`
- Certo: `Um sh-tile--large com cena, um sh-tile--deep de pé e três ou quatro sh-tile curtos.`

### R23 · A peça vem completa

Use todas as partes que a ficha marca como obrigatórias, na ordem do exemplo, com os atributos `role` e `aria-*` que aparecem lá. Falta de uma parte tira o nome, o estado ou o fechamento da peça. **Automática.**

- Errado: `<div class="sh-alert sh-alert--danger">Erro</div>`
- Certo: `Copiar o exemplo da ficha e trocar o texto.`

## Ação e formulário

### R24 · Uma ação principal por vez

Um só `sh-btn--primary` em cada área da tela. O resto é secundário, fantasma ou link. `sh-btn--accent` fica para doação e convite afetivo, um por tela. Dois botões cheios lado a lado obrigam a pessoa a parar para escolher. **Automática.**

- Errado: `Salvar e Voltar, os dois cheios.`
- Certo: `Salvar com sh-btn--primary e Voltar com sh-btn--ghost.`

### R25 · Sem seleção nativa

Nada de `<select>` nem `<input type="date">` crus. Use `sh-select` para muitas opções, `sh-radio` ou `sh-segmented` para poucas, `sh-date` para dia e `data-sh-hours` para hora. O controle do navegador não segue o tema e muda de aparelho para aparelho. **Automática.**

- Errado: `<select><option>Asa Sul</option></select>`
- Certo: `<div class="sh-select" data-sh-select><input type="hidden" id="centro" name="centro"><div data-sh-option data-sh-value="asa-sul">Asa Sul</div></div>`

### R26 · Formulário que se confere, campo na ordem

Todo formulário leva `data-sh-form`: ele confere, escreve o erro, monta o resumo e leva o foco. Não escreva essa parte. Todo controle fica num `sh-field` com `<label class="sh-field__label" for>`. A dica vem depois do controle, e o erro, depois da dica, com `aria-live="polite"`. Texto de exemplo dentro do campo não substitui o nome. Conferência escrita à mão esquece o foco, o erro que não some e o link do resumo. Dica em cima desalinha os campos, e exemplo some quando a pessoa digita. **Automática.**

- Errado: `<input placeholder="Seu nome">`
- Certo: `<form data-sh-form><div class="sh-field"><label class="sh-field__label" for="nome">Nome</label><input class="sh-input" id="nome" name="nome" type="text" required data-sh-error="Escreva o seu nome."></div></form>`

### R27 · Botão é botão, link é link

Ação na própria tela é `<button type="button">` (ou `type="submit"` no formulário). Mudança de página é `<a href>`, com o endereço de verdade. Se ainda não sabe qual é, deixe `#` e diga na entrega: não invente rota. Telefone e e-mail escritos na página são link: `tel:`, `https://wa.me/…`, `mailto:`. Botão só com ícone leva `aria-label`. É o que o teclado e o leitor de tela esperam. **Automática.**

- Errado: `<div class="sh-btn" onclick="salvar()">Salvar</div>`
- Certo: `<button type="button" class="sh-btn sh-btn--icon" aria-label="Fechar aviso">`

### R36 · Desfazer não some

Aviso passageiro com botão fica na tela até a pessoa fechar: `data-sh-toast-duration="0"`. E ele nunca é o único caminho: a mesma ação existe também na própria tela. Quem lê devagar, usa leitor de tela ou estava olhando para outro lado perde o botão.

- Errado: `Um aviso com Desfazer que some em cinco segundos.`
- Certo: `<div class="sh-toast" data-sh-dismissible data-sh-toast-duration="0">`

## Movimento e toque

### R28 · Movimento vem dos papéis

Tempo e curva só de `--sh-motion-*`. A entrada desacelera, a saída é mais curta, e o pedido de menos movimento do aparelho é respeitado. Tempo solto deixa cada tela com um ritmo diferente. **Automática.**

- Errado: `transition: all 0.3s ease;`
- Certo: `transition: background-color var(--sh-motion-feedback) var(--sh-motion-ease-feedback);`

### R29 · Nada anda sozinho

Carrossel, stories, abas e troca de palavra só avançam quando a pessoa pede. Sem reprodução automática. Quem lê devagar perde o conteúdo no meio.

- Errado: `setInterval(proximoSlide, 5000)`
- Certo: `Setas e posição do sh-carousel.`

### R30 · No celular, nada some e nada depende do mouse

O que não cabe muda de forma: encolhe, empilha ou abre com um toque visível. Nenhuma informação aparece só ao passar o cursor. A maioria usa o celular, e não pode receber uma versão mais pobre. **Automática.**

- Errado: `@media (max-width: 48rem) { .detalhes { display: none; } }`
- Certo: `Trocar "3 horários" por "3", ou abrir em sh-sheet.`

## Acesso para todos

### R31 · Estado nunca é só cor

Pago, erro, ligado e atual vêm com palavra, ícone ou forma. O estado sai de atributo (`aria-current`, `aria-pressed`, `disabled`, `aria-invalid`), não de classe como `is-active`. Há quem confunda verde e vermelho, e o leitor de tela não lê cor. **Automática.**

- Errado: `<a class="sh-nav__link is-active">`
- Certo: `<a class="sh-nav__link" aria-current="page">`

### R32 · Contraste medido e alvo do tamanho do dedo

Texto com 4,5 para 1; contorno de campo e foco com 3 para 1; área de toque de 44 por 44. As peças já entregam isso: não diminua. É o mínimo da norma de acessibilidade, a WCAG 2.2 nível AA.

- Errado: `.sh-btn { height: 28px; }`
- Certo: `sh-btn--sm, que mantém a área de toque de 44.`

### R33 · O foco sempre aparece

Nunca remova o contorno de foco. As peças usam `--sh-focus-ring` em `:focus-visible`. Quem usa teclado se perde sem ele. **Automática.**

- Errado: `*:focus { outline: none; }`
- Certo: `Não escrever nada: o sistema já cuida.`

### R34 · Imagem tem alternativa

Toda `<img>` tem `alt`. Decorativa leva `alt=""`; com informação, uma frase que diz o que importa. Sem `alt`, o leitor de tela lê o nome do arquivo. **Automática.**

- Errado: `<img src="retiro.jpg">`
- Certo: `<img src="retiro.jpg" alt="Jovens em roda no retiro de 2026">`

### R35 · Exemplo usa gente inventada

Nome, telefone, e-mail, foto e valor em exemplo, teste ou protótipo são sempre inventados. Dado de pessoa da missão não vai para código nem para conversa com IA.

- Errado: `O telefone real de quem coordena.`
- Certo: `maria@exemplo.org`

### R37 · O foco continua onde a pessoa está

Quando o script troca, tira ou põe um trecho da tela, leve o foco para o que ficou no lugar: o título novo, o item seguinte da lista ou o primeiro campo com erro. Título e área recebem `tabindex="-1"` para isso. Ao fechar uma Janela cujo botão sumiu, diga o destino: `ShalomSurface.close('#janela', { focus: '#item' })`. Se o elemento com foco some, o teclado volta ao começo da página e o leitor de tela fica em silêncio.

- Errado: `linha.remove();`
- Certo: `linha.remove(); seguinte.focus();`

### R38 · Ninguém entrega sem ver a tela

Rode `node _shalom-ds/ver.mjs <página>` até não sobrar problema e olhe as imagens que ele salva, em cinco larguras, no claro e no escuro, com cada janela aberta. Tela em que a pessoa envia, marca ou escolhe também se usa: `--passo="tocar Enviar"`, uma vez por gesto. Zero erro no conferidor quer dizer código certo, não tela certa. Nos testes com IA, as telas com desenho cortado e nome espremido tinham zero erro no código.

- Errado: `"O conferidor passou, está pronto."`
- Certo: `"Conferidor sem erro, ver.mjs sem problema, e olhei as dez imagens."`
