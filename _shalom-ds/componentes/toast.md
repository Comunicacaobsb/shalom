# Aviso passageiro (sh-toast)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Uma confirmação curta que flutua num canto da tela e some sozinha: presença salva, pedido anotado. O erro fica até a pessoa fechar.

Família: Retorno e camadas. Script: `/ds/v3/js/shalom-ds.js`, `/ds/v3/js/shalom-ds-feedback.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/toast.html`.

## Exemplo para copiar

```html
<button type="button" class="sh-btn sh-btn--primary" id="salvar-presenca"><span class="sh-btn__label">Salvar presença</span></button>

<!-- Direto no <body>, vazia, desde que a página abre -->
<div class="sh-toast-region" aria-live="polite" id="avisos-passageiros"></div>

<template id="aviso-presenca">
  <div class="sh-toast sh-toast--success" data-sh-dismissible>
    <i data-sh-icon="pronto" class="sh-toast__icon"></i>
    <p class="sh-toast__message">Presença de Marcos Teles salva.</p>
    <button type="button" class="sh-toast__dismiss" data-sh-dismiss aria-label="Fechar aviso">
      <i data-sh-icon="fechar"></i>
    </button>
  </div>
</template>

<script defer src="/ds/v3/js/shalom-ds.js"></script>
<script defer src="/ds/v3/js/shalom-ds-feedback.js"></script>
<script defer src="/ds/v3/js/shalom-ds-icons.js"></script>
<script>
  document.getElementById('salvar-presenca').addEventListener('click', function () {
    var regiao = document.getElementById('avisos-passageiros');
    regiao.append(document.getElementById('aviso-presenca').content.cloneNode(true));
    ShalomIcons.refresh(regiao);
  });
</script>
```

## Quando usar

### Use quando

- Algo deu certo e a pessoa pode seguir: salvou, enviou, copiou.
- Uma espera curta em segundo plano precisa de sinal, sem travar a tela.

### Prefira outra peça quando

- A mensagem precisa ficar na página: [Aviso](alert.md).
- O erro é de um campo: [Campo](field.md).
- A tela inteira falhou: [Estado de erro](error-state.md).
- A pessoa precisa responder antes de continuar: [Janela](modal.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-toast-region` | Se o aviso vai flutuar | O lugar onde os avisos aparecem. Fica direto no `<body>` e existe desde que a página abre |
| `sh-toast` | Sim | Um aviso. Leva `data-sh-dismissible`, para o botão saber o que fechar |
| `sh-toast__icon` | Sim | O ícone do tom, ou o `sh-spinner` na espera |
| `sh-toast__message` | Sim | Uma frase curta. `<strong>` destaca um nome |
| `sh-toast__action` | Não | Um `<button>` ou link dentro da mensagem, como Desfazer. Com ele, o aviso leva `data-sh-toast-duration="0"` e não some sozinho |
| `sh-toast__dismiss` | Sim | O botão de fechar, com `data-sh-dismiss` e `aria-label` |

## Variantes

```html
<div class="sh-stack" style="--sh-stack-gap: var(--sh-space-3); max-inline-size: 24rem">
<div class="sh-toast sh-toast--success" data-sh-dismissible>
  <i data-sh-icon="pronto" class="sh-toast__icon"></i>
  <p class="sh-toast__message">Presença de Marcos Teles salva.</p>
  <button type="button" class="sh-toast__dismiss" data-sh-dismiss aria-label="Fechar aviso">
    <i data-sh-icon="fechar"></i>
  </button>
</div>
<div class="sh-toast sh-toast--info" data-sh-dismissible>
  <i data-sh-icon="informacao" class="sh-toast__icon"></i>
  <p class="sh-toast__message">O retiro agora começa às 8h.</p>
  <button type="button" class="sh-toast__dismiss" data-sh-dismiss aria-label="Fechar aviso">
    <i data-sh-icon="fechar"></i>
  </button>
</div>
<div class="sh-toast sh-toast--loading" data-sh-dismissible>
  <span class="sh-spinner sh-spinner--sm sh-toast__icon" aria-hidden="true"></span>
  <p class="sh-toast__message">Enviando o comprovante</p>
  <button type="button" class="sh-toast__dismiss" data-sh-dismiss aria-label="Fechar aviso">
    <i data-sh-icon="fechar"></i>
  </button>
</div>
<div class="sh-toast sh-toast--danger" data-sh-dismissible>
  <i data-sh-icon="erro" class="sh-toast__icon"></i>
  <p class="sh-toast__message">O cartão foi recusado. Tente o PIX.</p>
  <button type="button" class="sh-toast__dismiss" data-sh-dismiss aria-label="Fechar aviso">
    <i data-sh-icon="fechar"></i>
  </button>
</div>
<div class="sh-toast sh-toast--success" data-sh-dismissible data-sh-toast-duration="0">
  <i data-sh-icon="pronto" class="sh-toast__icon"></i>
  <p class="sh-toast__message">Livro tirado do pedido. <button type="button" class="sh-toast__action">Desfazer</button></p>
  <button type="button" class="sh-toast__dismiss" data-sh-dismiss aria-label="Fechar aviso">
    <i data-sh-icon="fechar"></i>
  </button>
</div>
</div>
```

| Classe | Ícone | Some sozinho | Quando usar |
|---|---|---|---|
| `sh-toast--success` | `pronto` | Sim, em 5 segundos | Algo deu certo |
| `sh-toast--info` | `informacao` | Sim, em 5 segundos | Uma novidade sem urgência |
| `sh-toast--loading` | `sh-spinner` | Só com `data-sh-toast-duration` | Algo em andamento. Quem fecha é o programa |
| `sh-toast--danger` | `erro` | Nunca | Uma ação falhou |

### Onde a região fica

Sem outra classe, os avisos aparecem no canto de baixo, do lado direito. As classes abaixo vão na região e podem ser combinadas.

| Classe | Posição |
|---|---|
| `sh-toast-region--assertive` | Marca a região de erro, junto do `role="alert"` |
| `sh-toast-region--start` | No lado do começo da linha, o esquerdo em português |
| `sh-toast-region--top` | No alto da tela |
| `sh-toast-region--center` | No meio, na horizontal |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Contando | Automático no sucesso e na informação dentro da região | Uma barra fina encolhe na base do aviso |
| Outra duração | `data-sh-toast-duration="8000"`, em milissegundos | Fica esse tempo na tela |
| Sem relógio | `data-sh-toast-duration="0"` | Só sai pelo botão ou pelo programa |
| Em pausa | Cursor ou foco no aviso | O relógio e a barra param. Voltam de onde estavam quando os dois saem |
| Fechado | Botão, relógio ou `ShalomDS.dismiss(aviso)` | Some da tela e fica escondido com `hidden`. Quem criou o aviso pode tirá-lo da página depois |

## No celular

A região ocupa a largura da tela, com uma folga de cada lado, e fica embaixo. Com a barra de navegação do celular na tela, ela sobe sozinha e fica acima da barra.

## Acessibilidade

- Quem anuncia é a região. Use uma com `aria-live="polite"` para sucesso, informação e espera, e outra com `role="alert"` só para erro. No mesmo canto, a do erro empilha acima da outra, desde que venha depois dela no HTML:
- As duas regiões precisam estar na página desde o começo, vazias. Região criada junto com o primeiro aviso pode não ser lida.
- O foco não vai para o aviso quando ele aparece. Não ponha nele a única forma de fazer algo: ofereça o mesmo caminho na tela.
- Aviso com ação leva `data-sh-toast-duration="0"` e não some sozinho. Quando a pessoa usa a ação, o seu programa faz o pedido e fecha com `ShalomDS.dismiss(aviso)`.
- Um gesto novo troca o aviso anterior: feche o que está aberto antes de mostrar o próximo. Dois avisos com “Desfazer” deixam em dúvida o que volta.
- Excluir de vez não se resolve com “Desfazer”: peça confirmação antes, numa [Janela](modal.md).
- Desfazer nunca é o único caminho. Quem não viu o aviso precisa achar a mesma ação na tela, como um botão para pôr o livro de volta no pedido.
- O botão de fechar tem área de toque de 44 por 44 e precisa de `aria-label`.
- Com movimento reduzido, o aviso aparece sem animação de entrada.

```html
<div class="sh-toast-region" aria-live="polite"></div>
<div class="sh-toast-region" role="alert"></div>
```

## Regras

- **Sempre:** região direto no `<body>`, fora de qualquer `<dialog>`. Dentro dele, o aviso some junto quando a janela fecha.
- **Nunca:** erro que some sozinho.
- **Sempre:** no aviso com ação, `data-sh-toast-duration="0"` e a mesma ação em outro lugar da tela.
- **Sempre:** a região do erro depois da outra no HTML, com os mesmos modificadores de canto.
- **Nunca:** texto longo. Se precisa de título e explicação, é [Aviso](alert.md).
- **Sempre:** o Desfazer confere as regras da tela de novo. Se a situação mudou, ele não desfaz e diz por quê: “Este livro já saiu com Davi Prado.”

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-toast-ink` | Cor da barra de tempo e do girador | Cor do tom; `var(--sh-text-accent)` sem tom |
| `--sh-toast-duration-ms` e `--sh-toast-play-state` | Animação da barra. O script escreve, não mexa | `5000ms` e `running` |

| Atributo, evento ou função | Para quê |
|---|---|
| `data-sh-toast-duration` | Tempo na tela, em milissegundos. O erro ignora |
| `data-sh-dismissible` e `data-sh-dismiss` | Ligam o botão de fechar ao aviso |
| `sh:dismiss` | Evento disparado quando o aviso vai fechar |
| `ShalomDS.dismiss(aviso)` | Fecha pelo programa, por exemplo ao terminar uma espera |
| `ShalomDSFeedback.wire(aviso)` e `ShalomDSFeedback.refresh(raiz)` | Ligam o relógio à mão. Dentro de uma região isso já é automático |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-toast` `sh-toast--danger` `sh-toast--info` `sh-toast--loading` `sh-toast--success` `sh-toast__action` `sh-toast__dismiss` `sh-toast__icon` `sh-toast__message` `sh-toast-region` `sh-toast-region--assertive` `sh-toast-region--center` `sh-toast-region--start` `sh-toast-region--top`
