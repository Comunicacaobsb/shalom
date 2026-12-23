/* As próximas Reciclagens da missão. Só aqui se muda data: /reciclagem/ e /25anos/ leem esta lista.
   situacao: 'aberta', 'espera' (lista de espera, mesmo formulário) ou 'em-breve'.
   saldo: até quando pagar o restante. A que já terminou sai das duas páginas sozinha. */
(function () {
  "use strict";
  var FORMULARIO = "https://docs.google.com/forms/d/e/1FAIpQLScfYhOJvqU0cBZcgIaMuxLwosWY4UNyMBlFP-qWxTmwHyVQyw/viewform";
  var TURMAS = [
    { inicio: "2027-01-08", fim: "2027-01-17", situacao: "espera", link: FORMULARIO },
    { inicio: "2027-03-14", fim: "2027-03-23", situacao: "aberta", saldo: "22/02/2027", link: FORMULARIO }
  ];
  var MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

  function data(iso) { var p = iso.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }

  var hoje = new Date(); hoje.setHours(0, 0, 0, 0);

  // Cada turma pronta para a tela: { mes, ano, ini, fim, acontecendo, espera, aberta, selo: [tom, texto], saldo, link }
  window.SHALOM_RECICLAGENS = TURMAS.map(function (t) {
    var ini = data(t.inicio), acontecendo = ini <= hoje;
    var temLink = !acontecendo && Boolean(t.link);
    var espera = temLink && t.situacao === "espera", aberta = temLink && t.situacao === "aberta";
    return {
      mes: MESES[ini.getMonth()], ano: ini.getFullYear(), ini: ini, fim: data(t.fim),
      acontecendo: acontecendo, espera: espera, aberta: aberta, saldo: t.saldo || "", link: t.link || "",
      selo: acontecendo ? ["info", "Acontecendo agora"] : espera ? ["warning", "Lista de espera"]
        : aberta ? ["success", "Inscrições abertas"] : ["neutral", "Inscrições em breve"]
    };
  }).filter(function (t) { return t.fim >= hoje; });
})();
