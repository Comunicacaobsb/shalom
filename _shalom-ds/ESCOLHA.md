# Qual tela e qual peça usar

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Comece pela tela mais próxima e copie o modelo. Depois, para cada necessidade, siga a tabela. Se nada servir, pare e avise (R02).

## Modelos de tela

| Tela | Quando | Modelo | Tema | Peças | Rodapé |
|---|---|---|---|---|---|
| Início de um sistema | A pessoa entra e precisa saber o que é de hoje. | [telas/inicio.html](telas/inicio.html) | Base | [Casca do sistema](componentes/app-shell.md), [Página](componentes/page.md), [Navegação](componentes/nav.md), [Bento](componentes/bento.md), [Trilho](componentes/rail.md), [Stories](componentes/stories.md), [Expressão](componentes/expressive.md) | Nenhum: a casca já fecha a tela |
| Lista de trabalho | Quem coordena procura, filtra e age em muitas linhas. | [telas/lista.html](telas/lista.html) | Base | [Casca do sistema](componentes/app-shell.md), [Página](componentes/page.md), [Bento](componentes/bento.md), [Alternador](componentes/segmented.md), [Busca](componentes/search.md), [Tabela](componentes/table.md), [Selo](componentes/badge.md), [Paginação](componentes/pagination.md) | Nenhum: a casca já fecha a tela |
| Chamada no celular | Uma tarefa só, em pé, com o mesmo gesto muitas vezes: presença, quem chegou, conferência. Traz contagem à vista, incluir e tirar, concluir e corrigir. | [telas/chamada.html](telas/chamada.html) | Base | [Página](componentes/page.md), [Lista](componentes/list.md), [Avatar](componentes/avatar.md), [Ações do formulário](componentes/form-actions.md), [Aviso](componentes/alert.md), [Janela](componentes/modal.md), [Campo](componentes/field.md), [Entrada de texto](componentes/input.md) | Nenhum: a barra com a contagem fecha a tela |
| Escala com vagas | Dias, turnos e quem serve em cada um: lanchonete, acolhida, vigília, equipe do evento. Mostra onde falta gente, escolhe com um toque, tira e desfaz. No celular um dia embaixo do outro; no computador, a semana inteira. | [telas/escala.html](telas/escala.html) | Base | [Página](componentes/page.md), [Painel](componentes/panel.md), [Lista](componentes/list.md), [Selo](componentes/badge.md), [Botão](componentes/btn.md), [Folha](componentes/sheet.md), [Avatar](componentes/avatar.md), [Ações do formulário](componentes/form-actions.md) | Nenhum: a barra com a contagem e o desfazer fecha a tela |
| Agenda do dia | O que está livre agora e o que vem depois: salas, atendimentos, horários marcados. Traz uma lista que se atualiza de um dado só, cancelar com pergunta antes, aviso do que foi feito e lista vazia. | [telas/agenda.html](telas/agenda.html) | Base | [Casca do sistema](componentes/app-shell.md), [Página](componentes/page.md), [Trilha](componentes/breadcrumb.md), [Painel](componentes/panel.md), [Lista](componentes/list.md), [Selo](componentes/badge.md), [Janela](componentes/modal.md), [Aviso passageiro](componentes/toast.md), [Estado vazio](componentes/empty.md) | Nenhum: a casca já fecha a tela |
| Detalhe de um item | Uma formação, uma pessoa, um evento por dentro do sistema. | [telas/detalhe.html](telas/detalhe.html) | Base | [Casca do sistema](componentes/app-shell.md), [Página](componentes/page.md), [Trilha](componentes/breadcrumb.md), [Bento](componentes/bento.md), [Painel](componentes/panel.md), [Linha do tempo](componentes/timeline.md), [Ficha de dados](componentes/definition.md), [Lista](componentes/list.md), [Menu](componentes/menu.md), [Janela](componentes/modal.md) | Nenhum: a casca já fecha a tela |
| Inscrição em etapas | A pessoa preenche dados, escolhe e confirma. | [telas/formulario.html](telas/formulario.html) | Base | [Página](componentes/page.md), [Etapas](componentes/stepper.md), [Grupo de campos](componentes/fieldset.md), [Campo](componentes/field.md), [Entrada de texto](componentes/input.md), [Opção em cartão](componentes/option-card.md), [Resumo do pedido](componentes/summary.md), [Ações do formulário](componentes/form-actions.md) | sh-footer--compact |
| Formulário simples | Uma página só, aberta a qualquer pessoa, sem menu do sistema: pedido, contato, cadastro curto. Traz erro, resumo de erros e confirmação. | [telas/pedido.html](telas/pedido.html) | Base | [Página](componentes/page.md), [Campo](componentes/field.md), [Entrada de texto](componentes/input.md), [Grupo de campos](componentes/fieldset.md), [Escolha única](componentes/radio.md), [Aviso](componentes/alert.md), [Ações do formulário](componentes/form-actions.md), [Bento](componentes/bento.md) | sh-footer--compact |
| Formulário do sistema | Quem já está dentro do sistema registra algo com mais de três campos: reserva, aviso, cadastro, pedido interno. Traz escolha, dia, hora, campo que só aparece quando precisa, regra própria da tela e confirmação. | [telas/reserva.html](telas/reserva.html) | Base | [Casca do sistema](componentes/app-shell.md), [Página](componentes/page.md), [Trilha](componentes/breadcrumb.md), [Campo](componentes/field.md), [Seleção](componentes/select.md), [Data e hora](componentes/date.md), [Entrada de texto](componentes/input.md), [Escolha única](componentes/radio.md), [Ações do formulário](componentes/form-actions.md), [Aviso](componentes/alert.md), [Painel](componentes/panel.md), [Ficha de dados](componentes/definition.md) | Nenhum: a casca já fecha a tela |
| Entrada no sistema | Entrar com a conta ou aceitar um convite. | [telas/entrada.html](telas/entrada.html) | Base | [Entrada](componentes/auth.md), [Campo](componentes/field.md), [Entrada de texto](componentes/input.md), [Botão](componentes/btn.md), [Aviso](componentes/alert.md), [Logotipo](componentes/logo.md) | Nenhum |
| Página institucional | Quem chega de fora conhece um centro ou um serviço. | [telas/publica.html](telas/publica.html) | Base | [Cabeçalho](componentes/header.md), [Página](componentes/page.md), [Bento](componentes/bento.md), [Tabela](componentes/table.md), [Cartão](componentes/card.md), [Sanfona](componentes/accordion.md), [Rodapé](componentes/footer.md) | sh-footer--sitemap |
| Página de evento | Um retiro, um acampamento ou uma festa, com inscrição. | [telas/evento.html](telas/evento.html) | O tema do evento | [Página](componentes/page.md), [Bento](componentes/bento.md), [Trilho](componentes/rail.md), [Opção em cartão](componentes/option-card.md), [Sanfona](componentes/accordion.md), [Rodapé](componentes/footer.md) | sh-footer--editorial |
| Adoração e Vigília | A oração do membro, dentro do sistema: escala da capela, vigília, trecho do dia. Página pública de oração usa Formulário simples ou Página institucional. | [telas/adoracao.html](telas/adoracao.html) | kyrios | [Casca do sistema](componentes/app-shell.md), [Página](componentes/page.md), [Vitral das horas](componentes/chapel.md), [Bento](componentes/bento.md), [Botão](componentes/btn.md) | Nenhum: a casca já fecha a tela |

## Pedir uma ação

| Se | Use | Atenção |
|---|---|---|
| É a ação da tela | [Botão](componentes/btn.md) | Com sh-btn--primary, uma por área |
| São várias ações sobre o mesmo item | [Menu](componentes/menu.md) | A mais usada fica fora, como botão |
| A ação precisa ficar à mão enquanto a pessoa rola, no celular | [Botão flutuante](componentes/fab.md) | Uma por tela |
| Ligar ou desligar um filtro | [Filtro em pílula](componentes/chip.md) | Com aria-pressed |
| Copiar um código ou uma chave | [Copiar](componentes/copy.md) |  |
| Mandar para alguém | [Compartilhar](componentes/share.md) |  |

## Pedir uma escolha

| Se | Use | Atenção |
|---|---|---|
| De 2 a 5 opções curtas, uma só | [Escolha única](componentes/radio.md) | Todas à vista |
| Sim ou não que pede resposta | [Escolha única](componentes/radio.md) | Sim e Não, nada marcado antes |
| A opção precisa de explicação ou preço | [Opção em cartão](componentes/option-card.md) |  |
| Mais de 5 opções, uma só | [Seleção](componentes/select.md) | Com busca se passar de 10 |
| Várias opções ao mesmo tempo | [Caixa de marcar](componentes/checkbox.md) |  |
| Concordar ou autorizar | [Caixa de marcar](componentes/checkbox.md) | Desmarcada quer dizer não |
| Ligar algo que vale na hora | [Chave](componentes/switch.md) | Se só vale depois de salvar, use caixa de marcar |
| Trocar a visão do mesmo conteúdo | [Alternador](componentes/segmented.md) | De 2 a 4 visões |
| Quantidade pequena | [Quantidade](componentes/quantity.md) |  |
| Um dia ou uma hora num formulário | [Data e hora](componentes/date.md) | Nascimento é campo de texto com data-sh-format |
| Ver em que dias há horário livre | [Calendário](componentes/calendar.md) | Horas da capela é outro caso: veja Vitral |
| Ver o que acontece na semana, no mês ou no ano, com o nome de cada evento | [Calendário em mosaico](componentes/mosaic-calendar.md) | Para escolher horário livre, o Calendário |

## Dizer o que aconteceu

| Se | Use | Atenção |
|---|---|---|
| Deu certo e a pessoa pode seguir | [Aviso passageiro](componentes/toast.md) | Some sozinho |
| A mensagem precisa ficar na página | [Aviso](componentes/alert.md) |  |
| Faltou preencher algo no formulário | [Aviso](componentes/alert.md) | Resumo no topo, com link para cada campo. Copie de telas/pedido.html |
| O formulário foi enviado | [Bento](componentes/bento.md) | A confirmação entra no lugar do formulário. Página de fora: Bento com cena, como telas/pedido.html. Dentro do sistema: Painel com Ficha de dados, como telas/reserva.html |
| O erro é de um campo | [Campo](componentes/field.md) | Com sh-field__error |
| A tela inteira falhou | [Estado de erro](componentes/error-state.md) | Com tentar de novo |
| Ainda não há nada para mostrar | [Estado vazio](componentes/empty.md) | Com o primeiro passo |
| Uma palavra diz o estado de um item | [Selo](componentes/badge.md) | Não se toca |

## Esperar

| Se | Use | Atenção |
|---|---|---|
| Já se sabe a forma do conteúdo | [Esqueleto](componentes/skeleton.md) |  |
| Não se sabe a forma, e a área é grande | [Carregando](componentes/loading.md) | Com texto |
| A espera é dentro de um botão ou de uma linha | [Indicador de carga](componentes/spinner.md) |  |
| Dá para medir quanto falta | [Progresso](componentes/progress.md) | Com o número escrito |

## Abrir algo por cima

| Se | Use | Atenção |
|---|---|---|
| Precisa de resposta antes de continuar | [Janela](componentes/modal.md) | Excluir, sair sem salvar |
| Registrar algo curto sem sair da tela | [Janela](componentes/modal.md) | Até três campos. Mais que isso, página própria |
| Detalhe ou escolha no celular | [Folha](componentes/sheet.md) | Sobe de baixo |
| Menu ou filtros que vêm da borda | [Gaveta](componentes/drawer.md) |  |
| Um painel pequeno preso ao botão | [Painel ancorado](componentes/popover.md) |  |
| Uma explicação curta | [Dica](componentes/tooltip.md) | Nunca a única fonte da informação |

## Mostrar um conjunto

| Se | Use | Atenção |
|---|---|---|
| Assuntos diferentes na mesma tela | [Bento](componentes/bento.md) | Um bloco cheio, outros pequenos |
| Passos numerados para começar | [Bento](componentes/bento.md) | Num <ol>, com sh-bento--steps |
| Convite: como participar, ser voluntário, entrar numa célula | [Bento](componentes/bento.md) | Passos com sh-bento--steps, dúvidas na Sanfona e o contato na Ficha de dados. Parta de telas/publica.html |
| Três ou quatro frentes de mesmo peso, com uma frase cada | [Cartão](componentes/card.md) | Numa sh-grid. O Bento obriga a destacar uma delas |
| Itens parecidos para explorar | [Cartão](componentes/card.md) |  |
| Muitos itens parecidos, e a pessoa só passa o olho | [Trilho](componentes/rail.md) | Corre para o lado |
| Trilho com setas e posição | [Carrossel](componentes/carousel.md) |  |
| Linhas com título, detalhe e ação | [Lista](componentes/list.md) |  |
| Chamada ou presença, marcando um por um | [Lista](componentes/list.md) | Copie telas/chamada.html inteira. O nome é o <label> da caixa, a contagem fica na barra do pé e concluir leva a um Aviso no topo |
| Escala com vagas: dia, turno e quem serve | [Lista](componentes/list.md) | Copie telas/escala.html inteira. Um painel por dia, uma linha por vaga e o mesmo botão no mesmo canto. O nome se escolhe numa Folha, com um toque, e o desfazer fica na barra do pé |
| Histórico da própria pessoa, como pagamentos por mês | [Lista](componentes/list.md) | Com o Selo da situação. Tabela só para quem compara muitas pessoas |
| Comparar valores entre linhas | [Tabela](componentes/table.md) |  |
| Tabela com busca, filtro e seleção | [Tabela com filtros](componentes/datatable.md) |  |
| Dados de um item só | [Ficha de dados](componentes/definition.md) |  |
| Telefone, e-mail e endereço | [Ficha de dados](componentes/definition.md) | Cada um com o seu link |
| O que aconteceu, em ordem | [Linha do tempo](componentes/timeline.md) |  |
| Novidade de hoje, em sequência curta | [Stories](componentes/stories.md) |  |
| Horas da Adoração | [Vitral das horas](componentes/chapel.md) | A foto e a letra da Capela Kyrios só entram com autorização. Até lá, a cena da Adoração e a Fraunces, como em telas/adoracao.html |
| A semana da capela, dia a dia | [Lista](componentes/list.md) | Sete linhas com quantas horas faltam. O dia abre o Vitral |
| Em que hora há mais gente | [Mapa de ocupação](componentes/heat.md) |  |

## Organizar uma área

| Se | Use | Atenção |
|---|---|---|
| Área de trabalho com título e ações | [Painel](componentes/panel.md) |  |
| Partes do mesmo assunto, uma por vez | [Abas](componentes/tabs.md) |  |
| Perguntas que abrem e fecham | [Sanfona](componentes/accordion.md) |  |
| Texto longo para ler | [Texto corrido](componentes/prose.md) |  |
| Campos que respondem à mesma pergunta | [Grupo de campos](componentes/fieldset.md) |  |
| Formulário em partes | [Etapas](componentes/stepper.md) |  |

## Levar a outro lugar

| Se | Use | Atenção |
|---|---|---|
| Margem, título e ritmo de qualquer tela | [Página](componentes/page.md) | Toda tela usa. Evita CSS próprio |
| Sistema com vários módulos | [Casca do sistema](componentes/app-shell.md) | Menu ao lado e barra embaixo no celular |
| Uma tarefa só, no celular, como conferir quem chegou | [Página](componentes/page.md) | Sem casca nem barra de navegação. Parta de telas/chamada.html |
| Formulário curto dentro do sistema | [Página](componentes/page.md) | sh-page--narrow na casca. Copie o formulário de telas/pedido.html, com sh-form-actions no fim |
| Site aberto ao público | [Cabeçalho](componentes/header.md) |  |
| Lugares principais | [Navegação](componentes/nav.md) |  |
| Caminho de volta em página funda | [Trilha](componentes/breadcrumb.md) |  |
| Lista longa, página por página | [Paginação](componentes/pagination.md) |  |
