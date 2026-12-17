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

  /* interruptor de estado das tarefas + contador por área
     Para partilhar o estado entre todos, colar em BASE o endereço da base de dados Firebase (ver README.md).
     Vazio = os interruptores mexem, mas não guardam (ao recarregar voltam ao exemplo). */
  var BASE = "";
  var NOMES = { nao: "Por começar", curso: "Em curso", feito: "Feito" };
  var ORDEM = ["nao", "curso", "feito"];
  var guardado = {};
  var tarefas = Array.prototype.slice.call(document.querySelectorAll(".tarefas li"));
  var pintores = [];
  function contar() {
    Array.prototype.forEach.call(document.querySelectorAll(".area"), function (a) {
      var todas = a.querySelectorAll(".tarefas li").length;
      var feitas = a.querySelectorAll('.tarefas li[data-estado="feito"]').length;
      var p = a.querySelector("[data-progresso]");
      if (p) p.textContent = feitas + " de " + todas + " tarefas concluídas";
    });
  }
  function enviar(k, v) {
    if (!BASE) return;
    fetch(BASE.replace(/\/$/, "") + "/estados/t" + k + ".json", { method: "PUT", body: JSON.stringify(v) }).catch(function () {});
  }
  tarefas.forEach(function (li, k) {
    var v = guardado[k] || li.getAttribute("data-estado") || "nao";
    if (!NOMES[v]) v = "nao";
    var b = document.createElement("button");
    b.type = "button"; b.className = "estado";
    b.innerHTML = '<span class="estado-txt"></span><span class="estado-trilho"><span class="estado-bola"></span></span>';
    function pintar() {
      li.setAttribute("data-estado", v); b.setAttribute("data-v", v);
      b.querySelector(".estado-txt").textContent = NOMES[v];
      b.setAttribute("aria-label", "Estado da tarefa: " + NOMES[v] + ". Clique para mudar.");
    }
    b.addEventListener("click", function () {
      v = ORDEM[(ORDEM.indexOf(v) + 1) % 3]; pintar(); contar();
      guardado[k] = v; enviar(k, v);
    });
    pintores[k] = function (novo) { if (NOMES[novo] && novo !== v) { v = novo; pintar(); } };
    pintar(); li.appendChild(b);
  });
  contar();
  function sincronizar() {
    if (!BASE) return;
    fetch(BASE.replace(/\/$/, "") + "/estados.json").then(function (r) { return r.json(); }).then(function (d) {
      if (!d) return;
      Object.keys(d).forEach(function (c) {
        var k = parseInt(c.slice(1), 10);
        if (pintores[k]) pintores[k](d[c]);
      });
      contar();
    }).catch(function () {});
  }
  sincronizar();
  setInterval(sincronizar, 15000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) sincronizar(); });

  botao.addEventListener("click", function () {
    var aberto = menu.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", aberto ? "true" : "false");
  });
  window.addEventListener("hashchange", mostrar);
  mostrar();

  /* carrossel das pessoas */
  (function () {
    var cx = document.getElementById("pessoas");
    if (!cx) return;
    var cartoes = Array.prototype.slice.call(cx.querySelectorAll(".pessoa"));
    if (cartoes.length < 2) return;
    var n = 0;
    cx.classList.add("carrossel");
    cx.setAttribute("tabindex", "0");
    var barra = document.createElement("div");
    barra.className = "carr-barra";
    var ant = document.createElement("button");
    ant.type = "button"; ant.setAttribute("aria-label", "Pessoa anterior"); ant.textContent = "\u2190";
    var seg = document.createElement("button");
    seg.type = "button"; seg.setAttribute("aria-label", "Pessoa seguinte"); seg.textContent = "\u2192";
    var meio = document.createElement("div");
    var estado = document.createElement("div");
    estado.className = "carr-estado"; estado.setAttribute("aria-live", "polite");
    var pontos = document.createElement("div");
    pontos.className = "carr-pontos";
    var bs = cartoes.map(function (c, k) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", c.querySelector("h2").textContent);
      b.addEventListener("click", function () { ir(k); });
      pontos.appendChild(b);
      return b;
    });
    meio.appendChild(estado); meio.appendChild(pontos);
    barra.appendChild(ant); barra.appendChild(meio); barra.appendChild(seg);
    cx.appendChild(barra);
    function ir(k) {
      n = (k + cartoes.length) % cartoes.length;
      cartoes.forEach(function (c, m) { c.classList.toggle("ativa", m === n); });
      bs.forEach(function (b, m) { if (m === n) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
      estado.textContent = (n + 1) + " de " + cartoes.length + " \u00b7 " + cartoes[n].querySelector("h2").textContent;
    }
    ant.addEventListener("click", function () { ir(n - 1); });
    seg.addEventListener("click", function () { ir(n + 1); });
    cx.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") ir(n - 1);
      if (e.key === "ArrowRight") ir(n + 1);
    });
    var x0 = null;
    cx.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    cx.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var d = e.changedTouches[0].clientX - x0;
      if (Math.abs(d) > 50) ir(d < 0 ? n + 1 : n - 1);
      x0 = null;
    });
    ir(0);
  })();
})();
