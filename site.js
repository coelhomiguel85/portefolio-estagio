/* Navegação entre páginas (uma só página HTML, secções ligadas por #endereço) */
(function () {
  var secoes = Array.prototype.slice.call(document.querySelectorAll("section[data-page]"));
  var links = Array.prototype.slice.call(document.querySelectorAll("#menu a"));
  var menu = document.getElementById("menu");
  var botao = document.querySelector(".menu-btn");
  var main = document.getElementById("conteudo");
  var primeira = true;

  function mostrar() {
    var id = location.hash.replace("#", "") || "inicio";
    if (!secoes.some(function (s) { return s.id === id; })) id = "inicio";
    secoes.forEach(function (s) { s.hidden = s.id !== id; });
    links.forEach(function (a) {
      if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    var atual = secoes.filter(function (s) { return s.id === id; })[0];
    document.title = (id === "inicio" ? "" : atual.dataset.titulo + " :: ") + "Portefólio de Estágio";
    menu.classList.remove("aberto");
    botao.setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
    if (!primeira) main.focus({ preventScroll: true });
    primeira = false;
  }

  botao.addEventListener("click", function () {
    var aberto = menu.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", aberto ? "true" : "false");
  });
  window.addEventListener("hashchange", mostrar);
  mostrar();
})();
