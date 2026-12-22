# Envio de mídia (sh-uploader)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

Envia fotos e vídeos e mostra cada um: o que já subiu, o que está subindo e o que falhou.

Família: Formulário. Script: `/ds/v3/js/shalom-ds-form.js`. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/uploader.html`.

## Exemplo para copiar

```html
<div class="sh-uploader" id="fotos-retiro">
  <div class="sh-file" data-sh-file data-sh-max-size="5242880">
    <input class="sh-file__input" type="file" id="fotos" accept="image/png,image/jpeg,image/webp" multiple aria-describedby="fotos-regra">
    <label class="sh-file__drop" for="fotos">
      <i data-sh-icon="imagem" class="sh-file__icon"></i>
      <span class="sh-file__prompt">Arraste as fotos do retiro ou <b class="sh-file__browse">escolha no aparelho</b></span>
      <span class="sh-file__meta" id="fotos-regra">PNG, JPG ou WEBP, até 5&nbsp;MB cada</span>
    </label>
    <ul class="sh-file__list"></ul>
  </div>
  <ul class="sh-uploader__gallery" aria-label="Fotos enviadas">
    <li class="sh-uploader__item">
      <div class="sh-uploader__thumb"><img src="/fotos/capela-do-retiro.webp" alt=""></div>
      <div class="sh-uploader__meta">
        <p class="sh-uploader__name">capela-do-retiro.webp</p>
        <p class="sh-uploader__size">1,4 MB</p>
      </div>
      <div class="sh-uploader__actions">
        <button type="button" class="sh-btn sh-btn--ghost sh-btn--icon sh-btn--sm" aria-label="Remover capela-do-retiro.webp">
          <i data-sh-icon="excluir" class="sh-btn__icon"></i>
        </button>
      </div>
    </li>
    <li class="sh-uploader__item">
      <div class="sh-uploader__thumb"><img src="/fotos/cartaz-do-retiro.webp" alt=""></div>
      <div class="sh-uploader__meta">
        <p class="sh-uploader__name">cartaz-do-retiro.webp</p>
        <p class="sh-uploader__size">2,1 MB</p>
      </div>
      <div class="sh-uploader__actions">
        <button type="button" class="sh-btn sh-btn--ghost sh-btn--icon sh-btn--sm" aria-label="Remover cartaz-do-retiro.webp">
          <i data-sh-icon="excluir" class="sh-btn__icon"></i>
        </button>
      </div>
    </li>
  </ul>
</div>
```

## Quando usar

### Use quando

- Quem administra envia várias fotos ou vídeos e precisa acompanhar cada um.
- O que já foi enviado fica à vista para conferir e remover, como a galeria de um evento.

### Prefira outra peça quando

- É um anexo que segue com o formulário: [Arquivo](file.md).
- As fotos são só para ver: [Foto e vídeo](media.md) ou [Carrossel](carousel.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-uploader` | Sim | Junta a área de soltar e a galeria |
| `sh-file` | Se ainda dá para enviar | A área de soltar e a lista do que foi escolhido, com as partes da peça Arquivo |
| `sh-uploader__gallery` | Sim | A grade do que foi enviado. Vazia, não aparece |
| `sh-uploader__item` | Se houver envio | Um arquivo da galeria |
| `sh-uploader__thumb` | Se houver item | A miniatura em 4 por 3: imagem, girador ou ícone de erro |
| `sh-uploader__meta` | Se houver item | Nome, tamanho, andamento ou erro |
| `sh-uploader__name` | Se houver item | O nome do arquivo, cortado com reticências quando não cabe |
| `sh-uploader__size` | Não | O tamanho |
| `sh-uploader__progress` | Se o item está subindo | Um `<progress>` com o andamento |
| `sh-uploader__error` | Se o item falhou | O que houve e o que fazer |
| `sh-uploader__actions` | Se o item tiver ação | O botão de remover, alinhado à direita |

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Enviado | Item sem `data-state` | Miniatura, nome, tamanho e botão de remover |
| Enviando | `data-state="uploading"` no item | A sua página põe o girador na miniatura e o `sh-uploader__progress` nos dados |
| Com erro | `data-state="error"` no item | Campo na cor de perigo. O texto vai em `sh-uploader__error` |
| Galeria vazia | Automático, com a `<ul>` sem nada dentro, nem espaço ou quebra de linha | A galeria some e fica a área de soltar |

## Celular

A grade ajusta o número de colunas à largura, com cada item de pelo menos 9rem. Tocar na área abre a câmera ou as fotos, conforme o aparelho.

## Acessibilidade

- Os tipos e o tamanho aceitos aparecem antes da escolha.
- O girador leva `role="status"` e o texto “Enviando” escondido da vista.
- O `<progress>` leva `aria-label` com o nome do arquivo.
- O botão de remover diz qual arquivo remove.
- No erro, a miniatura é decorativa. Quem informa é o texto de `sh-uploader__error`.
- Depois de remover um item, leve o foco para um vizinho ou para a área de envio. A peça não faz isso.

## Regras

- **Sempre:** um erro que diga o que fazer, como “Envie PNG, JPG ou WEBP”.
- **Sempre:** confirmar antes de apagar uma foto já publicada.
- **Sempre:** conferir tipo e tamanho no servidor.
- **Nunca:** item subindo sem andamento nem girador.
- **Nunca:** foto de pessoa publicada sem a autorização que a missão pede.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-uploader-thumb-min` | Largura mínima de cada item na grade | `9rem` |

| Atributo ou evento | Onde | O que faz |
|---|---|---|
| `data-sh-file` e `data-sh-max-size` | No `sh-file` de dentro | Ligam a área de soltar e o limite por arquivo, em bytes |
| `sh:file:change` | No `sh-file`, sobe até `sh-uploader` | Sai quando a escolha muda, com `detail.files` e `detail.rejected` |
| `data-state` | No `sh-uploader__item` | `uploading` ou `error`, escrito pela sua página |

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-uploader` `sh-uploader__actions` `sh-uploader__error` `sh-uploader__gallery` `sh-uploader__item` `sh-uploader__meta` `sh-uploader__name` `sh-uploader__progress` `sh-uploader__size` `sh-uploader__thumb`
