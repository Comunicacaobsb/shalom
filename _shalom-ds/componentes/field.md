# Campo (sh-field)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Dá a cada campo de formulário o mesmo desenho: o nome em cima, o controle no meio e, embaixo, a dica e o aviso de erro.

Família: Formulário. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/field.html`.

## Exemplo para copiar

```html
<div class="sh-field sh-field--required">
  <label class="sh-field__label" for="nome">Nome completo</label>
  <input class="sh-input" id="nome" name="nome" type="text" autocomplete="name" required aria-describedby="nome-dica nome-erro">
  <p class="sh-field__hint" id="nome-dica">Como está no seu documento.</p>
  <p class="sh-field__error" id="nome-erro" aria-live="polite"></p>
</div>
```

## Quando usar

### Use quando

- Há qualquer controle de formulário: texto, seleção, quantidade, envio de arquivo.
- A pessoa precisa de uma dica ou de um aviso de erro junto do controle.

### Prefira outra peça quando

- O controle é o que a pessoa digita: ele vai dentro do campo, veja [Entrada de texto](input.md).
- São vários campos ou opções de uma mesma pergunta: [Grupo de campos](fieldset.md).
- É um aviso sobre a tela inteira: [Aviso](alert.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-field` | Sim | A moldura. Um por controle |
| `sh-field__label` | Sim | O nome do campo, num `<label for>` ligado ao `id` do controle |
| O controle | Sim | [Entrada de texto](input.md), [Seleção](select.md) ou outro. Não tem classe do campo |
| `sh-field__hint` | Não | A ajuda para preencher, sempre depois do controle |
| `sh-field__error` | Se o campo for conferido | O que está errado e como resolver. Fica na página, vazio |
| `sh-field__counter` | Se o limite for de 100 letras ou mais | Quanto já foi escrito |

## Variantes

| Classe | O que muda | Quando usar |
|---|---|---|
| `sh-field--required` | Asterisco depois do nome | O campo é obrigatório. O controle leva `required` |
| `sh-field--optional` | Escreve “(opcional)” depois do nome | Quase tudo é obrigatório e este não é |
| `sh-field--compact` | Menos espaço entre as partes | Formulário longo e apertado |
| `sh-field--inline` | Nome ao lado do controle. Quebra quando falta espaço | Busca ou filtro de um campo só |

## Estados

```html
<div class="sh-field" data-sh-counter>
  <label class="sh-field__label" for="saude">Observações de saúde</label>
  <textarea class="sh-input" id="saude" name="saude" maxlength="280" aria-describedby="saude-dica saude-erro"></textarea>
  <p class="sh-field__hint" id="saude-dica">Alergias e remédios de uso contínuo. Até 280 letras.</p>
  <p class="sh-field__error" id="saude-erro" aria-live="polite"></p>
  <p class="sh-field__counter" aria-hidden="true">0/280</p>
</div>
```

Em limite de 100 letras ou mais, ponha o contador e diga o limite na dica. Com `/ds/v3/js/shalom-ds.js` na página, o script:

- lê o limite em `data-sh-counter="280"` ou, sem valor, no `maxlength`;
- escreve quanto já foi e o limite ao abrir a tela, a cada letra e depois de limpar o formulário;
- marca o erro se o texto passar do limite, o que só acontece sem `maxlength`, e desfaz quando volta.

| Estado | Como ligar | O que acontece |
|---|---|---|
| Em foco | Automático | O nome ganha a cor da marca |
| Erro | `data-state="error"` na moldura, `aria-invalid="true"` no controle e o texto em `sh-field__error` | Nome, contorno e contador na cor de perigo |
| Certo | `data-state="success"` na moldura | Contorno da entrada de texto e dica na cor de sucesso |
| Desligado | `data-disabled` na moldura e `disabled` no controle | Nome e dica perdem a cor |
| Contando | `data-sh-counter` na moldura, com `maxlength` no controle | O contador muda a cada letra. Precisa de `/ds/v3/js/shalom-ds.js` |

## O formulário que se confere

Todo formulário leva `data-sh-form`. Ele confere os campos ao enviar, escreve cada erro embaixo do campo dele, junta todos num resumo no topo com um link para cada um e leva o foco para lá. Corrigiu, o erro some do campo e do resumo. Não escreva essa parte à mão. Precisa de `/ds/v3/js/shalom-ds-form.js`.

```html
<form class="sh-stack" id="retiro" action="#" method="post" data-sh-form data-sh-summary="A inscrição ainda não foi enviada">
  <div class="sh-field sh-field--required">
    <label class="sh-field__label" for="retiro-nome">Nome</label>
    <input class="sh-input" id="retiro-nome" name="nome" type="text" autocomplete="name" required data-sh-error="Escreva o seu nome." aria-describedby="retiro-nome-erro">
    <p class="sh-field__error" id="retiro-nome-erro" aria-live="polite"></p>
  </div>
  <fieldset class="sh-fieldset" data-sh-error="Diga se quer que a equipe ligue para você.">
    <legend class="sh-fieldset__legend">Quer que a equipe ligue para você?</legend>
    <div class="sh-fieldset__body sh-fieldset__body--options">
      <label class="sh-radio">
        <input class="sh-radio__input" type="radio" name="ligar" value="sim" required aria-describedby="ligar-erro">
        <span class="sh-radio__box"></span>
        <span class="sh-radio__label">Sim</span>
      </label>
      <label class="sh-radio">
        <input class="sh-radio__input" type="radio" name="ligar" value="nao" required aria-describedby="ligar-erro">
        <span class="sh-radio__box"></span>
        <span class="sh-radio__label">Não</span>
      </label>
    </div>
    <p class="sh-field__error" id="ligar-erro" aria-live="polite"></p>
  </fieldset>
  <div class="sh-field sh-field--required" data-sh-when="ligar=sim" hidden>
    <label class="sh-field__label" for="retiro-fone">Telefone</label>
    <input class="sh-input" id="retiro-fone" name="fone" type="tel" autocomplete="tel" required data-sh-error="Escreva o telefone com DDD." aria-describedby="retiro-fone-dica retiro-fone-erro">
    <p class="sh-field__hint" id="retiro-fone-dica">Com o DDD.</p>
    <p class="sh-field__error" id="retiro-fone-erro" aria-live="polite"></p>
  </div>
  <div class="sh-form-actions"><div class="sh-form-actions__group">
    <button type="submit" class="sh-btn sh-btn--primary"><span class="sh-btn__label">Enviar inscrição</span></button>
  </div></div>
</form>
```

### O que sobra para a sua tela

```js
const form = document.getElementById('retiro');

form.addEventListener('submit', (e) => {
  e.preventDefault();                       // só chega aqui quando está tudo certo
  enviar(ShalomDSForm.values(form));        // { nome: '…', ligar: 'sim', fone: '…' }
});

// A regra que é só desta tela: a frase do erro, ou '' quando está certo.
ShalomDSForm.rule(form, 'nome', (v) => v.nome.includes(' ') ? '' : 'Escreva também o sobrenome.');
```

| Atributo | Onde | O que faz |
|---|---|---|
| `data-sh-form` | No `<form>` | Liga a conferência |
| `data-sh-summary` | No `<form>` | O título do resumo: o que ainda não aconteceu. Até três campos, deixe sem: não há resumo, e o foco vai ao primeiro campo errado |
| `data-sh-error` | No controle ou no `sh-fieldset` | A frase de quando está vazio |
| `data-sh-error-format` | No controle | A frase de quando está preenchido errado. Sem ela, vale a do sistema |
| `data-sh-one` | No `sh-fieldset` de caixas | Pede pelo menos uma marcada |
| `data-sh-when="ligar=sim"` | Na moldura, com `hidden` | O campo só aparece com essa resposta. Vários valores: `ligar=sim\|talvez`. Escondido, não é cobrado nem enviado |

O que ele confere: `required` (também em [Escolha única](radio.md), [Seleção](select.md) e [Data e hora](date.md)), `minlength`, `pattern`, e-mail, telefone, data digitada e [Arquivo](file.md) recusado.

Numa [Janela](modal.md), com `method="dialog"`, ela só fecha quando está certo, e abre limpa na vez seguinte.

O servidor confere tudo de novo. Se ele recusar, mostre um [Aviso](alert.md) de erro no topo e leve o foco para o aviso. O que a pessoa escreveu continua no lugar.

O caso inteiro, com dia, hora, regra própria e confirmação, está nas telas Formulário do sistema (`telas/reserva.html`) e Formulário simples (`telas/pedido.html`).

## No celular

O campo ocupa a largura da coluna. Na versão com o nome ao lado, o controle desce para baixo do nome quando não cabe.

## Acessibilidade

- O `<label for>` dá o nome ao controle, e tocar no nome leva o foco a ele.
- Ligue a dica e o erro ao controle com `aria-describedby`, com os dois `id`.
- O erro é lido quando aparece, por causa do `aria-live="polite"`.
- O erro precisa de `aria-invalid="true"` no controle e de texto. A cor sozinha não avisa.
- No campo desligado, diga na dica o que falta para liberar.
- O contador leva `aria-hidden="true"`. Escreva o limite na dica.

## Regras

- **Sempre:**`data-sh-form` no formulário, em vez de escrever a conferência à mão.
- **Sempre:** nome visível em todo campo.
- **Sempre:** dica e erro depois do controle.
- **Sempre:** mensagem de erro que diz o que fazer, como “Digite o DDD e os 9 números”.
- **Nunca:** use o texto de exemplo de dentro do campo no lugar do nome.
- **Nunca:** espaço ou quebra de linha dentro de um `sh-field__error` vazio. Ele deixa de sumir.
- **Nunca:** “(opcional)” ou `sh-field--optional` num campo que pode virar obrigatório.
- **Nunca:** dois controles na mesma moldura. Use [Grupo de campos](fieldset.md).

## Referência

| Atributo | Onde | O que faz |
|---|---|---|
| `data-state` | Na moldura | `error` ou `success` |
| `data-disabled` | Na moldura | Apaga o nome e a dica |
| `data-sh-counter` | Na moldura | Liga o contador. O limite vem do valor ou do `maxlength`. Passar do limite marca o erro |

Se o texto do controle mudar pelo programa, chame `ShalomDS.refresh(area)` para refazer a contagem. O erro posto pela sua aplicação ou pelo servidor continua: o contador só desfaz o que ele mesmo marcou.

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-field-gap` | Espaço entre as partes | `var(--sh-space-2)` |
| `--sh-field-label-width` | Largura do nome na versão ao lado | `10rem` |
| `--sh-field-control-min` | Largura mínima do controle na versão ao lado | `12rem` |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-field` `sh-field--compact` `sh-field--inline` `sh-field--optional` `sh-field--required` `sh-field__counter` `sh-field__error` `sh-field__hint` `sh-field__label`
