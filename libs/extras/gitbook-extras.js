/* Ajustes de barra, por scripts/ajusta_gitbook.py.
 *
 * Os botões do gitbook são criados em tempo de execução pelos plugins, e não
 * existem no HTML servido — por isso aqui se espera por eles em vez de mexer
 * no documento direto.
 */
(function () {
  "use strict";

  var CHAVE = "bk-noturno";

  function noturno(ligado) {
    var book = document.querySelector(".book");
    if (!book) return;
    book.className = book.className.replace(/\bcolor-theme-\S+/g, "").trim();
    if (ligado) book.className += " color-theme-2";
    try { localStorage.setItem(CHAVE, ligado ? "1" : "0"); } catch (e) {}
    var btn = document.querySelector("[data-bk-noturno] i");
    if (btn) btn.className = ligado ? "fa fa-sun-o" : "fa fa-moon-o";
    var a = document.querySelector("[data-bk-noturno]");
    if (a) a.setAttribute("title", ligado ? "Modo diurno" : "Modo noturno");
  }

  function ligadoAgora() {
    try { return localStorage.getItem(CHAVE) === "1"; } catch (e) { return false; }
  }

  function ajusta() {
    var barra = document.querySelector(".book-header .btn-group")
             || document.querySelector(".book-header");
    if (!barra) return false;

    // Fora o botão "i" dos atalhos de teclado.
    var info = document.querySelector(".book-header .fa-info");
    if (info) {
      var pai = info.closest("a") || info.parentNode;
      if (pai && pai.parentNode) pai.parentNode.removeChild(pai);
    }

    // Botão de modo noturno, se ainda não existir.
    if (!document.querySelector("[data-bk-noturno]")) {
      var a = document.createElement("a");
      a.href = "#";
      a.className = "btn";
      a.setAttribute("data-bk-noturno", "1");
      a.setAttribute("aria-label", "Alternar modo noturno");
      a.innerHTML = '<i class="fa fa-moon-o"></i>';
      a.addEventListener("click", function (e) {
        e.preventDefault();
        noturno(!ligadoAgora());
      });
      var lupa = document.querySelector(".book-header .fa-search");
      var ancora = lupa && (lupa.closest("a") || lupa.parentNode);
      if (ancora && ancora.parentNode) {
        ancora.parentNode.insertBefore(a, ancora.nextSibling);
      } else {
        barra.appendChild(a);
      }
    }

    noturno(ligadoAgora());
    return !!info || true;
  }

  // Os plugins montam a barra depois do carregamento; tenta por alguns
  // segundos e desiste em silêncio, sem quebrar a página.
  var tentativas = 0;
  var t = setInterval(function () {
    tentativas++;
    if (ajusta() && document.querySelector("[data-bk-noturno]")) {
      clearInterval(t);
    } else if (tentativas > 60) {
      clearInterval(t);
    }
  }, 100);
})();
