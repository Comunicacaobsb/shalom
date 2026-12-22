# Arquivo (sh-file)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Recebe um comprovante, uma foto ou um documento. A pessoa escolhe no aparelho ou arrasta para a área, e vê antes o que é aceito.

Família: Formulário. Script: `/ds/v3/js/shalom-ds-form.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/file.html`.

## Exemplo para copiar

```html
<div class="sh-field">
  <label class="sh-field__label" for="comprovante">Comprovante da comunhão de bens</label>
  <div class="sh-file" data-sh-file data-sh-max-size="5242880">
    <input class="sh-file__input" type="file" id="comprovante" name="comprovante"
           accept=".pdf,image/png,image/jpeg" aria-describedby="comprovante-regra comprovante-erro">
    <label class="sh-file__drop" for="comprovante">
      <i data-sh-icon="anexo" class="sh-file__icon"></i>
      <span class="sh-file__prompt">Arraste o comprovante ou <b class="sh-file__browse">escolha no aparelho</b></span>
      <span class="sh-file__meta" id="comprovante-regra">PDF, PNG ou JPG, até 5&nbsp;MB</span>
    </label>
    <ul class="sh-file__list"></ul>
  </div>
  <p class="sh-field__error" id="comprovante-erro" aria-live="polite"></p>
</div>
```

## Quando usar

### Use quando

- A pessoa anexa algo a um formulário: comprovante, autorização, documento.
- O arquivo segue junto quando o formulário é enviado.
- É uma imagem só, mesmo sendo foto: a capa de um aviso, o cartaz de um evento.

### Prefira outra peça quando

- São fotos e vídeos de um evento, com andamento e galeria do que já subiu: [Envio de mídia](uploader.md).
- A pessoa só baixa um arquivo: um [Botão](btn.md) em forma de link.
- É um texto que dá para digitar: [Entrada de texto](input.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-file` | Sim | A peça. Sem `data-sh-file`, a área de soltar não aparece |
| `sh-file__input` | Sim | O `<input type="file">`. Vem antes da área, para o anel de foco funcionar |
| `sh-file__drop` | Sim | O `<label for>` que serve de área de soltar e de botão |
| `sh-file__icon` | Não | Ícone da área |
| `sh-file__prompt` | Sim | O convite |
| `sh-file__browse` | Se o convite falar em escolher | O trecho sublinhado. É texto: a área inteira abre a escolha |
| `sh-file__meta` | Sim | Os tipos aceitos e o tamanho máximo, à vista antes da escolha |
| `sh-file__list` | Não | A lista do que foi escolhido. Se faltar, o script cria |
| `sh-file__item` | Se houver arquivo já salvo | Uma linha da lista. O script cria as novas |
| `sh-file__item-icon` | Não | Ícone de uma linha escrita por você |
| `sh-file__name` | Se houver linha | O nome do arquivo, cortado com reticências quando não cabe |
| `sh-file__size` | Não | O tamanho |
| `sh-file__remove` | Se a linha puder sair | Botão de remover, com o nome do arquivo no `aria-label` |
| `sh-file__error` | Se a linha tiver erro | Diz o que houve com aquele arquivo |
| `sh-file__progress` | Se a sua página envia e mede o andamento | Um `<progress>` na linha. Você cria e atualiza |
| `sh-field__label` | Se não houver `aria-label` no campo | O nome do que se pede |
| `sh-field__error` | Se houver limite de tamanho | O script escreve aqui a frase do limite e a do tipo recusado. Leva `aria-live="polite"` |

## Variantes

Não há classe de variante. O que muda vem dos atributos.

| Atributo | O que muda | Quando usar |
|---|---|---|
| `multiple` | Aceita vários. Arrastar soma à lista. Escolher de novo pela janela do aparelho troca a seleção inteira | Várias fotos ou vários comprovantes |
| `accept` | Filtra o que a janela do aparelho oferece. O arquivo de outro tipo é marcado com erro e segura o envio | Sempre |
| `data-sh-max-size` | Marca com erro o arquivo maior que o limite, em bytes, e segura o envio. A página não precisa de código para isso | Quando o servidor tem limite |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Sem script | Automático, sem `data-sh-enhanced` | A área some e fica o campo de arquivo do navegador |
| Foco | Automático, pelo teclado | Anel de foco na área |
| Arrastando por cima | `data-state="dragover"` em `sh-file`, posto pelo script | Contorno cheio e fundo de seleção |
| Grande demais | Automático, pelo `data-sh-max-size` | A linha recebe `data-state="error"` e a frase do limite. O `sh-field` e o `<input>` também ficam com erro |
| Erro da sua página | `data-state="error"` no `sh-field` ou `aria-invalid="true"` no `<input>` | Área com contorno grosso na cor de perigo |
| Desligado | `disabled` no `<input>` | A área perde a cor e não abre |

Com um arquivo recusado na lista, o envio não sai. No formulário com `data-sh-form`, a recusa entra no mesmo resumo dos outros erros, e você não escreve nada: veja [Campo](field.md). O servidor confere de novo.

Para mostrar o que foi aceito, como a miniatura da imagem, escute `sh:file:change` no `sh-file`. Os recusados vêm separados.

```js
arquivo.addEventListener('sh:file:change', (e) => {
  const { files, rejected } = e.detail;            // rejected: os que passaram do tamanho ou do tipo
  if (files.length && !rejected.length) mostrarMiniatura(files[0]);
  else esconderMiniatura();
});
```

Depois de enviar, `form.reset()` limpa a lista e o erro.

## Celular

Tocar na área abre a escolha do aparelho, com os arquivos e fotos que o sistema oferecer. Arrastar é coisa de computador, por isso o convite precisa falar em escolher.

## Acessibilidade

- O campo de arquivo continua na página, fora da vista: recebe o foco pelo Tab e abre a escolha pelo teclado.
- Ligue a regra e o erro ao campo com `aria-describedby`.
- Cada botão de remover diz o nome do arquivo. O script já faz isso nas linhas que cria.
- Depois de remover um arquivo escolhido, o foco volta para o campo.
- Em `sh-file__progress`, ponha `aria-label` com o nome do arquivo.
- Arrastar é um atalho. A escolha pelo toque ou pelo teclado sempre existe.

## Regras

- **Sempre:** tipos e tamanho aceitos escritos em `sh-file__meta`.
- **Sempre:** um `sh-field__error` vazio quando houver `accept` ou limite de tamanho.
- **Sempre:** conferir tipo e tamanho no servidor.
- **Nunca:** contar só com `accept` para barrar um tipo, porque ele é conferência do navegador.
- **Nunca:** área de soltar feita com `<div>` no lugar do `<label>`.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-file-drop-size` | Altura mínima da área de soltar | `8rem` |
| `--sh-file-bg` | Fundo da área. Os estados trocam o valor | `var(--sh-surface-sunken)` |
| `--sh-file-border` | Cor do contorno da área. Os estados trocam o valor | `var(--sh-border-control)` |
| `--sh-file-item-border` | Cor da borda de cada linha. Só o erro a mostra | `transparent` |

| Atributo, evento ou método | Onde | O que faz |
|---|---|---|
| `data-sh-file` | Em `sh-file` | Liga a peça |
| `data-sh-max-size` | Em `sh-file` | Limite por arquivo, em bytes |
| `data-sh-enhanced` | Em `sh-file`, posto pelo script | Indica que a peça está montada. Não escreva |
| `data-sh-accept-error` | Em `sh-file` | Troca a frase do tipo recusado. A padrão sai do `accept`: "Este tipo de arquivo não é aceito. Escolha PDF ou imagem." |
| `data-sh-file-remove` | No botão, posto pelo script | Posição do arquivo na lista |
| `data-sh-keep` | Em `sh-field__error` | O script deixa o texto como está. O campo ainda é marcado com erro |
| `sh:file:change` | Em `sh-file`, sobe na página | Sai quando a escolha muda, com `detail.files` e `detail.rejected`, os recusados |
| `sh:file:blocked` | No `<form>` | Sai quando o envio foi segurado por um arquivo recusado, com `detail.input`. Com `preventDefault()`, o foco fica por sua conta |
| `ShalomDSForm.refresh(raiz)` | No script da página | Monta peças inseridas depois. O script já faz isso sozinho ao vê-las entrar |

Linhas escritas por você, de arquivos já salvos, continuam na lista quando a pessoa escolhe outros. Ao tocar em remover, saem da tela e emitem `sh:file:change`. Para saber qual apagar no servidor, use o clique no botão.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-file` `sh-file__browse` `sh-file__drop` `sh-file__error` `sh-file__icon` `sh-file__input` `sh-file__item` `sh-file__item-icon` `sh-file__list` `sh-file__meta` `sh-file__name` `sh-file__progress` `sh-file__prompt` `sh-file__remove` `sh-file__size`
