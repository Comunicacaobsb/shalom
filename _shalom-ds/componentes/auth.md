# Entrada (sh-auth)

<!-- Arquivo gerado. Não edite: a fonte fica no repositório Comunicacaobsb/shalom-design-system. -->

O cartão para entrar em um sistema da missão com e-mail e senha. Tem lugar para o aviso de erro e para a ajuda de quem esqueceu a senha.

Família: Formulário. Script: nenhum. O exemplo vivo está no repositório do sistema, em `docs-site/componentes/auth.html`.

## Exemplo para copiar

```html
<main class="sh-auth">
  <div class="sh-auth__card">
    <div class="sh-auth__brand">
      <svg class="sh-icon sh-icon--xl" viewBox="0 0 108.05 103.84" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M61.9,59.64h.01c1.6-6.22,5.15-11.69,10.02-15.64-4.88,3.95-8.43,9.41-10.03,15.64Z"/>
        <path fill="currentColor" d="M9.23,76.1s.25.08.67.2l-.67-.2h0Z"/>
        <path fill="currentColor" d="M86.61,36.04c1.74-1.15,3.35-2.48,4.82-3.95.13-.13.23-.29.36-.42-.15.16-.29.33-.44.48-1.44,1.44-3.03,2.75-4.74,3.88h0Z"/>
        <path fill="currentColor" d="M94.9,27.74c-.32.49-.66.97-1.01,1.44.35-.47.69-.94,1.01-1.44Z"/>
        <path fill="currentColor" d="M103.5,40.32c-.82-3.6-2.08-7.07-3.67-10.35-.3,2.87-.87,5.65-1.73,8.32-2.58,8.22-7.59,15.44-14.27,20.74-1.13.88-2.3,1.71-3.51,2.46,14.35,4.13,9.18,11.77,9.18,11.77-5.18-2.8-8.68,2-13.11,4.63-4.46,2.63-7.18,2.76-27.72,3.47-19.4.66-22.84,11.34-23.17,12.56,8.17,5.54,17.95,8.79,28.51,8.79,3.75,0,7.41-.42,10.95-1.17,1.29-.29,2.58-.63,3.84-.99,4.33-1.3,8.41-3.21,12.16-5.55,1.5-.96,2.96-1.96,4.33-3.04.58-.42,1.13-.91,1.71-1.38,3.5-3,6.58-6.45,9.2-10.33,5.46-8.08,8.63-17.83,8.63-28.33,0-4-.46-7.87-1.34-11.62v.02Z"/>
        <path fill="currentColor" d="M30.53,45.88c2.88.91,6.76,2.09,10.68,3.13.83.2,1.67.45,2.46.66.29.12.58.21.88.29,6.22,2,11.56,4.84,13.89,6.76,1.21.88,2.37,1.87,3.46,2.91,1.6-6.23,5.15-11.69,10.03-15.64.7-.57,1.44-1.12,2.21-1.63,1.75-1.21,3.71-2.21,5.76-3.01.38-.16.79-.29,1.17-.46,1.96-.75,3.81-1.71,5.54-2.86,1.71-1.13,3.29-2.44,4.74-3.88.15-.15.29-.32.44-.48.75-.79,1.45-1.62,2.11-2.49.35-.47.69-.95,1.01-1.44.55-.84,1.07-1.69,1.53-2.58.11-.22.25-.43.35-.66-1.53-2.42-3.32-4.71-5.28-6.87-7.2-7.88-16.87-13.46-27.78-15.58-3.12-.58-6.37-.91-9.71-.91-4.12,0-8.16.5-12.04,1.45-10.79,2.63-20.24,8.67-27.11,16.95-1.26,1.58-2.47,3.2-3.58,4.87-.58.92-1.09,1.83-1.62,2.79,1.46,3.96,3.7,7.49,6.58,10.46,2.09,2.15,4.51,4,7.15,5.45.87.48,1.76.91,2.66,1.3,1.46.58,2.92,1.08,4.47,1.46h0Z"/>
        <path fill="currentColor" d="M39,67.29s-22.15-6.48-29.88-28.46c-.09-.24-.17-.48-.26-.72-.24-.73-.48-1.47-.69-2.24-.35-1.25-.66-2.52-.9-3.82-2.58,6.09-4.06,12.83-4.06,19.89,0,6.17,1.12,12.08,3.17,17.54.83,2.29,1.79,4.5,2.91,6.58,0,0,.18.06.5.15,2.87.55,17.17,2.56,29.21-8.92Z"/>
      </svg>
      <h1 class="sh-heading-3 sh-auth__title">Entrar no painel</h1>
      <p class="sh-body-sm sh-text-muted sh-auth__lede">Livraria da missão</p>
    </div>
    <div class="sh-auth__notice"></div>
    <form class="sh-stack" style="--sh-stack-gap: var(--sh-space-4)" action="/entrar" method="post" data-sh-form>
      <div class="sh-field sh-field--required">
        <label class="sh-field__label" for="email">E-mail</label>
        <input class="sh-input" id="email" name="email" type="email" autocomplete="username" required data-sh-error="Escreva o seu e-mail." aria-describedby="email-erro">
        <p class="sh-field__error" id="email-erro" aria-live="polite"></p>
      </div>
      <div class="sh-field sh-field--required">
        <label class="sh-field__label" for="senha">Senha</label>
        <input class="sh-input" id="senha" name="senha" type="password" autocomplete="current-password" required data-sh-error="Escreva a sua senha." aria-describedby="senha-erro">
        <p class="sh-field__error" id="senha-erro" aria-live="polite"></p>
      </div>
      <button type="submit" class="sh-btn sh-btn--primary sh-auth__submit"><span class="sh-btn__label">Entrar</span></button>
    </form>
    <div class="sh-auth__links">
      <a href="/recuperar-senha">Esqueci minha senha</a>
      <a href="/pedir-acesso">Pedir acesso</a>
    </div>
  </div>
</main>
```

## Quando usar

### Use quando

- A pessoa precisa se identificar antes de usar o sistema.
- É recuperar a senha, criar uma nova ou avisar que a conta não tem acesso.

### Prefira outra peça quando

- São campos de um cadastro ou inscrição: [Campo](field.md) e [Ações do formulário](form-actions.md).
- É uma pergunta curta por cima da tela: [Janela](modal.md).
- A pessoa já entrou e quer ver a conta ou sair: [Menu da pessoa](user-menu.md).

## Anatomia

| Parte | Obrigatória | Para quê |
|---|---|---|
| `sh-auth` | Se a entrada é uma página inteira | O fundo que ocupa a tela e centraliza o cartão |
| `sh-auth__card` | Sim | O cartão |
| `sh-auth--scene` | Não | Na `sh-auth`, para receber a pessoa com uma ilustração: em cima no celular, ao lado no computador |
| `sh-auth__scene` | Se houver `sh-auth--scene` | A ilustração, antes do cartão, com `aria-hidden="true"` |
| `sh-auth__brand` | Sim | O topo, centralizado: pomba, título e frase de apoio |
| `sh-auth__title` | Sim | O que se faz aqui. Na página de entrada, é o `<h1>` |
| `sh-auth__lede` | Não | De que sistema é a entrada |
| `sh-auth__notice` | Se há erro ou aviso a mostrar | Onde entra o [Aviso](alert.md). Vazio, sem espaço nem quebra de linha dentro, não ocupa lugar |
| `sh-auth__submit` | Se houver formulário | O botão de enviar, na largura toda |
| `sh-auth__divider` | Se houver `sh-auth__oauth` | A palavra “ou” entre as duas formas de entrar |
| `sh-auth__oauth` | Não | Botões para entrar com outra conta |
| `sh-auth__links` | Não | Esqueci a senha, pedir acesso |
| `sh-auth__foot` | Não | Nota de rodapé fora do cartão, sobre dados ou versão |

Com cena, a estrutura é esta:

```html
<main class="sh-auth sh-auth--scene">
  <div class="sh-scene sh-auth__scene" aria-hidden="true">…</div>
  <div class="sh-auth__card">…</div>
</main>
```

`sh-auth__foot` vai dentro de `sh-auth`, depois do cartão. Fica no pé da tela e nunca cobre o cartão:

```html
<main class="sh-auth">
  <div class="sh-auth__card">
    <div class="sh-auth__brand">
      <h1 class="sh-heading-3 sh-auth__title">Entrar no painel</h1>
    </div>
  </div>
  <p class="sh-auth__foot">Seus dados são usados só para o acesso ao painel.</p>
</main>
```

## Variantes

| Composição | O que leva | Quando usar |
|---|---|---|
| Entrar | E-mail, senha e links de ajuda | O caso comum |
| Recuperar senha | Só o e-mail | Depois de “Esqueci minha senha” |
| Criar nova senha | Senha duas vezes, com `autocomplete="new-password"` | A partir do link recebido por e-mail |
| Com outra conta | `sh-auth__divider` e `sh-auth__oauth` | Quando o sistema aceita mesmo essa forma de entrada |
| Sem acesso | Cartão sem formulário, com o e-mail conectado e o botão de sair | A pessoa entrou e não tem permissão |

A peça não tem classe de variante. Muda o conteúdo do cartão.

## Estados

| Estado | Como ligar | O que acontece |
|---|---|---|
| Senha ou e-mail errado | `sh-alert--danger` com `role="alert"` | É lido na hora |
| Conta sem permissão | `sh-alert--danger` com `role="alert"` | Diz a quem pedir a liberação |
| E-mail sem confirmar | `sh-alert--warning` com `role="status"` | Diz o que a pessoa precisa fazer |
| Link enviado | `sh-alert--success` com `role="status"` | Confirma sem dizer se o endereço existe |
| Campo inválido | `aria-invalid="true"` no campo e texto em `sh-field__error` | O erro aparece embaixo do campo. Ver [Campo](field.md) |
| Enviando | `data-loading="true"` no botão | Ver [Botão](btn.md) |

A peça não tem script. Quem valida, envia e mostra o aviso é o sistema.

## No celular

O cartão ocupa a largura da tela, com respiro em volta, e a altura acompanha a área visível do navegador. Os links quebram de linha quando não cabem lado a lado.

## Acessibilidade

- Todo campo tem nome visível em cima.
- `autocomplete` certo deixa o navegador e o gerenciador de senhas preencherem: `username`, `current-password` e `new-password`.
- Os links de ajuda têm área de toque de 44px de altura e anel de foco.
- A pomba é decorativa e leva `aria-hidden="true"`: o nome do sistema está no texto.
- Quem monta liga a mensagem de erro ao campo com `aria-describedby` e, depois de um envio com erro, leva o foco ao primeiro campo inválido.

## Regras

- **Sempre:** a mesma mensagem para e-mail que não existe e para senha errada.
- **Sempre:** um só botão cheio no cartão.
- **Nunca:** texto de exemplo no lugar do nome do campo.
- **Nunca:** bloquear colar no campo de senha.
- **Nunca:** a pomba redesenhada, girada ou com outra proporção.

## Referência

| Ajuste | O que muda | Padrão |
|---|---|---|
| `--sh-auth-width` | Largura máxima do cartão | `26rem` |

A peça não tem atributo próprio nem dispara eventos.

## Todas as classes desta peça

Se não está aqui, não existe.

`sh-auth` `sh-auth--scene` `sh-auth__brand` `sh-auth__card` `sh-auth__divider` `sh-auth__foot` `sh-auth__lede` `sh-auth__links` `sh-auth__notice` `sh-auth__oauth` `sh-auth__scene` `sh-auth__submit` `sh-auth__title`
