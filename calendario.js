/* Calendário escolar interativo (Macro > Meso > Micro).
   Editar só o bloco CONFIG e o bloco DADOS. Ver README.md. */
(function () {
/* ========== 1. CONFIGURAÇÃO ========== */
const CONFIG = {
  titulo: "Planeamento de Educação Física",
  anoLetivo: "2026/2027",
  modoEdicao: false,           // false = só leitura (site público). true = mostra o separador "Adicionar" (só guarda no navegador de quem edita)
  sheets: { macro: "", meso: "", micro: "" } // links CSV do Google Sheets (Publicar na Web). Vazio = usa DADOS
};

/* ========== 2. DADOS (substitua pelo JSON exportado) ========== */
const DADOS = {
 macro: [
  {id:"p1",tipo:"periodo",titulo:"1.º Período",inicio:"2026-09-14",fim:"2026-12-17",notas:"Datas ilustrativas: confirmar com o calendário escolar oficial"},
  {id:"f1",tipo:"ferias",titulo:"Interrupção do Natal",inicio:"2026-12-18",fim:"2027-01-04",notas:""},
  {id:"a1",tipo:"avaliacao",titulo:"Reuniões de avaliação do 1.º período",inicio:"2026-12-18",fim:"2026-12-22",notas:""},
  {id:"p2",tipo:"periodo",titulo:"2.º Período",inicio:"2027-01-05",fim:"2027-03-19",notas:""},
  {id:"f2",tipo:"ferias",titulo:"Interrupção do Carnaval",inicio:"2027-02-08",fim:"2027-02-10",notas:""},
  {id:"m1",tipo:"marco",titulo:"Torneio interturmas",inicio:"2027-03-10",fim:"2027-03-10",notas:"Exemplo de marco do estágio"},
  {id:"f3",tipo:"ferias",titulo:"Interrupção da Páscoa",inicio:"2027-03-22",fim:"2027-04-02",notas:""},
  {id:"p3",tipo:"periodo",titulo:"3.º Período",inicio:"2027-04-05",fim:"2027-06-09",notas:""}
 ],
 meso: [
  {id:"u1",periodo:"p1",titulo:"UD1 · Voleibol",inicio:"2026-09-14",fim:"2026-11-06",aulas:"16",objetivos:"Executar passe e manchete com qualidade\nParticipar no jogo 2x2 aplicando as regras",conteudos:"Passe, manchete e serviço\nJogo 2x2",competencias:"Desenvolvimento motor\nCultura desportiva",recursos:"Bolas de voleibol e redes\nGrelha de avaliação diagnóstica"},
  {id:"u2",periodo:"p2",titulo:"UD2 · Natação e Pólo Aquático",inicio:"2027-01-05",fim:"2027-02-26",aulas:"12",objetivos:"Nadar crol com coordenação respiratória\nParticipar em jogo reduzido de pólo aquático",conteudos:"Crol e retropedalagem\nJogos de adaptação ao meio aquático",competencias:"Desenvolvimento motor\nSaúde e segurança",recursos:"Piscina\nPranchas e bolas"},
  {id:"u3",periodo:"p3",titulo:"UD3 · Atletismo",inicio:"2027-04-05",fim:"2027-05-28",aulas:"12",objetivos:"Executar corrida de velocidade e estafetas",conteudos:"Partida, aceleração e passagem de testemunho",competencias:"Desenvolvimento motor\nCooperação",recursos:"Pista e cones\nTestemunhos"}
 ],
 micro: [
  {id:"a01",unidade:"u1",data:"2026-09-15",sessao:"1",sumario:"Apresentação e avaliação diagnóstica de Voleibol.",atividades:"Jogo 2x2\nPreenchimento da grelha de diagnóstico",estrategias:"Jogo reduzido\nObservação sistemática",avaliacao:"Grelha de avaliação diagnóstica (escala 1 a 3)",materiais:"Grelha de diagnóstico\nhttps://exemplo.pt/grelha-voleibol.pdf"},
  {id:"a02",unidade:"u1",data:"2026-09-17",sessao:"2",sumario:"Passe e manchete: aquisição do gesto técnico.",atividades:"Exercícios a pares\nJogo condicionado 2x2",estrategias:"Instrução demonstrativa\nFeedback individual",avaliacao:"Observação dos critérios de êxito",materiais:"Bolas e redes"},
  {id:"a03",unidade:"u2",data:"2027-01-12",sessao:"1",sumario:"Adaptação ao meio aquático.",atividades:"Imersão e flutuação\nDeslizamentos",estrategias:"Jogos de adaptação",avaliacao:"Observação da confiança no meio aquático",materiais:"Pranchas"},
  {id:"a04",unidade:"u2",data:"2027-02-02",sessao:"4",sumario:"Crol, retropedalagem e jogo do Piolho.",atividades:"Crol com coordenação respiratória\nRetropedalagem\nJogo do Piolho",estrategias:"Instrução demonstrativa\nJogo de perseguição na água",avaliacao:"Observação do deslocamento e da respiração",materiais:"Pranchas e bolas"},
  {id:"a05",unidade:"u3",data:"2027-04-08",sessao:"1",sumario:"Corrida de velocidade: partida e aceleração.",atividades:"Partidas de pé\nEstafetas de velocidade",estrategias:"Exercício critério",avaliacao:"Grelha de observação",materiais:"Cones e testemunhos"}
 ]
};

/* ========== 3. MOTOR (não precisa de editar) ========== */
const KEY = "calEscolar_" + CONFIG.anoLetivo;
const host = document.getElementById("cal-escolar");
const root = host.attachShadow({ mode: "open" });
const LBL = { periodo: "Período", avaliacao: "Avaliação", ferias: "Interrupção letiva", marco: "Marco" };
const F = {
 macro: [["tipo","Tipo","select",["periodo","avaliacao","ferias","marco"]],["titulo","Título"],["inicio","Início","date"],["fim","Fim","date"],["notas","Notas","textarea"]],
 meso: [["periodo","Período","ref:macro"],["titulo","Título da unidade"],["inicio","Início","date"],["fim","Fim","date"],["aulas","N.º de aulas previstas","number"],["objetivos","Objetivos (um por linha)","textarea"],["conteudos","Conteúdos (um por linha)","textarea"],["competencias","Competências / Aprendizagens Essenciais","textarea"],["recursos","Recursos (um por linha)","textarea"]],
 micro: [["unidade","Unidade didática","ref:meso"],["data","Data","date"],["sessao","N.º da aula","number"],["sumario","Sumário"],["atividades","Atividades (uma por linha)","textarea"],["estrategias","Estratégias","textarea"],["avaliacao","Avaliação formativa","textarea"],["materiais","Materiais e links (um por linha)","textarea"]]
};
let D, fonteSheets = false;
const S = { v: "macro", p: "", u: "", q: "", edit: null, nivel: "micro", aviso: "" };
const $ = s => root.querySelector(s), $$ = s => root.querySelectorAll(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const lines = s => String(s || "").split(/\n|\s\|\s/).map(x => x.trim()).filter(Boolean);
const dt = d => new Date(d + "T00:00");
const fd = d => d ? dt(d).toLocaleDateString("pt-PT", { day: "numeric", month: "short", year: "numeric" }) : "sem data";
const hoje = new Date().toISOString().slice(0, 10);
const byId = (n, id) => D[n].find(x => x.id === id);
const sortBy = k => (a, b) => (a[k] || "").localeCompare(b[k] || "");
const podeEditar = () => CONFIG.modoEdicao && !fonteSheets;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) {} };
const loadLocal = () => { try { const s = localStorage.getItem(KEY); if (s) return JSON.parse(s); } catch (e) {} return JSON.parse(JSON.stringify(DADOS)); };
const nd = v => { const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(v.trim()); return m ? `${m[3]}-${m[2].padStart(2,"0")}-${m[1].padStart(2,"0")}` : v.trim(); };

function csv(t) {
  const r = []; let row = [], f = "", q = false;
  for (let i = 0; i < t.length; i++) { const c = t[i];
    if (q) { if (c === '"') { if (t[i+1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true; else if (c === ",") { row.push(f); f = ""; }
    else if (c === "\n") { row.push(f); r.push(row); row = []; f = ""; } else if (c !== "\r") f += c; }
  if (f || row.length) { row.push(f); r.push(row); }
  const h = (r.shift() || []).map(s => s.trim().replace(/^\ufeff/, ""));
  return r.filter(x => x.some(v => v.trim())).map(x => Object.fromEntries(h.map((k, i) => [k, nd(x[i] || "")])));
}

async function init() {
  const u = CONFIG.sheets;
  if (u.macro && u.meso && u.micro) {
    try {
      const [a, b, c] = await Promise.all([u.macro, u.meso, u.micro].map(x => fetch(x).then(r => { if (!r.ok) throw 0; return r.text(); })));
      D = { macro: csv(a), meso: csv(b), micro: csv(c) }; fonteSheets = true;
    } catch (e) { D = loadLocal(); S.aviso = "Não foi possível ler o Google Sheets. Verifique os links CSV; a mostrar os dados incluídos no código."; }
  } else D = loadLocal();
  render();
}

function list(t, s, lk, open) {
  const L = lines(s); if (!L.length) return "";
  return `<details${open ? " open" : ""}><summary>${t}</summary><ul>${L.map(x => `<li>${lk && /^https?:\/\//.test(x) ? `<a href="${esc(x)}" target="_blank" rel="noopener">${esc(x.replace(/^https?:\/\/(www\.)?/, "").slice(0, 50))}</a>` : esc(x)}</li>`).join("")}</ul></details>`;
}
const edBtns = (n, id) => podeEditar() ? `<div class="ed"><button data-ed="${n}" data-id="${id}">Editar</button><button data-del="${n}" data-id="${id}">Apagar</button></div>` : "";
const periodos = () => D.macro.filter(x => x.tipo === "periodo").sort(sortBy("inicio"));

function banda() {
  const all = D.macro.filter(x => x.inicio); if (!all.length) return "";
  const t = d => dt(d).getTime(), dia = 864e5;
  const a = Math.min(...all.map(x => t(x.inicio))), b = Math.max(...all.map(x => t(x.fim || x.inicio))) + dia, T = b - a;
  const pos = x => { const s = t(x.inicio), e = t(x.fim || x.inicio) + dia; return `left:${(s - a) / T * 100}%;width:${Math.max(.5, (e - s) / T * 100)}%`; };
  const h = t(hoje);
  return `<div class="banda" role="img" aria-label="Linha do ano letivo">
    ${all.filter(x => x.tipo === "periodo").map(x => `<button class="b-per" style="${pos(x)}" data-go="meso" data-p="${x.id}" title="${esc(x.titulo)}">${esc(x.titulo)}</button>`).join("")}
    ${all.filter(x => x.tipo !== "periodo").map(x => `<span class="b-${x.tipo}" style="${pos(x)}" title="${esc(x.titulo)}"></span>`).join("")}
    ${h >= a && h < b ? `<i class="hoje" style="left:${(h - a) / T * 100}%"><em>hoje</em></i>` : ""}</div>
    <p class="legenda"><span class="k-per"></span>Períodos <span class="k-ferias"></span>Interrupções <span class="k-avaliacao"></span>Avaliação <span class="k-marco"></span>Marcos</p>`;
}

function vMacro() {
  const ev = D.macro.filter(x => x.tipo !== "periodo").sort(sortBy("inicio"));
  return banda() + `<div class="grid">${periodos().map(p => {
    const us = D.meso.filter(u => u.periodo === p.id).sort(sortBy("inicio"));
    const na = D.micro.filter(a => us.some(u => u.id === a.unidade)).length, at = hoje >= p.inicio && hoje <= p.fim;
    return `<article class="card${at ? " atual" : ""}"><div class="row"><h3>${esc(p.titulo)}</h3>${at ? '<span class="tag">a decorrer</span>' : ""}</div>
      <p class="muted">De ${fd(p.inicio)} a ${fd(p.fim)}. ${us.length} ${us.length===1?'unidade':'unidades'}, ${na} ${na===1?'aula planificada':'aulas planificadas'}.</p>${p.notas ? `<p class="nota">${esc(p.notas)}</p>` : ""}
      <div class="chips">${us.map(u => `<button class="chip" data-go="meso" data-u="${u.id}">${esc(u.titulo)}</button>`).join("") || '<span class="muted">Ainda sem unidades.</span>'}</div>
      <button class="lnk" data-go="meso" data-p="${p.id}">Ver unidades deste período</button>${edBtns("macro", p.id)}</article>`; }).join("")}</div>
    <h3 class="sec">Marcos, avaliação e interrupções</h3><ul class="tl">${ev.map(e => `<li class="${e.tipo}"><div class="tx"><b>${esc(e.titulo)}</b><br><span class="muted">${LBL[e.tipo] || e.tipo}, ${fd(e.inicio)}${e.fim && e.fim !== e.inicio ? " a " + fd(e.fim) : ""}</span>${e.notas ? `<br><small>${esc(e.notas)}</small>` : ""}</div>${edBtns("macro", e.id)}</li>`).join("")}</ul>`;
}

function vMeso() {
  let us = D.meso.slice().sort(sortBy("inicio"));
  if (S.u) us = us.filter(u => u.id === S.u); else if (S.p) us = us.filter(u => u.periodo === S.p);
  return `<div class="bar"><label>Período<select data-f="p"><option value="">Todos</option>${periodos().map(p => `<option value="${p.id}"${S.p === p.id ? " selected" : ""}>${esc(p.titulo)}</option>`).join("")}</select></label></div>
  <div class="grid">${us.map(u => { const p = byId("macro", u.periodo), n = D.micro.filter(a => a.unidade === u.id).length, pct = +u.aulas ? Math.min(100, Math.round(n / u.aulas * 100)) : 0;
    return `<article class="card"><p class="muted">${p ? esc(p.titulo) : "Sem período"}, ${fd(u.inicio)} a ${fd(u.fim)}</p><h3>${esc(u.titulo)}</h3>
      <div class="prog"><i style="width:${pct}%"></i></div><p class="muted">${n} de ${esc(u.aulas || "?")} aulas planificadas</p>
      ${list("Objetivos", u.objetivos, 0, 1)}${list("Conteúdos", u.conteudos)}${list("Competências / Aprendizagens Essenciais", u.competencias)}${list("Recursos", u.recursos, 1)}
      <button class="lnk" data-go="micro" data-u="${u.id}">${n===1?'Ver o plano de aula':'Ver os '+n+' planos de aula'}</button>${edBtns("meso", u.id)}</article>`; }).join("") || '<p class="muted">Não há unidades neste período. Adicione uma no separador Adicionar.</p>'}</div>`;
}

function vMicro() {
  let as = D.micro.slice().sort((a, b) => (a.data || "").localeCompare(b.data || "") || (+a.sessao) - (+b.sessao));
  if (S.u) as = as.filter(a => a.unidade === S.u); else if (S.p) as = as.filter(a => { const u = byId("meso", a.unidade); return u && u.periodo === S.p; });
  if (S.q) { const q = S.q.toLowerCase(); as = as.filter(a => Object.values(a).join(" ").toLowerCase().includes(q)); }
  const prox = as.find(a => a.data >= hoje);
  return `<div class="bar"><label>Unidade<select data-f="u"><option value="">Todas</option>${D.meso.slice().sort(sortBy("inicio")).map(u => `<option value="${u.id}"${S.u === u.id ? " selected" : ""}>${esc(u.titulo)}</option>`).join("")}</select></label>
  <label>Pesquisar<input type="search" data-f="q" value="${esc(S.q)}" placeholder="Sumário, atividade, material"></label></div>
  <div class="list">${as.map(a => { const u = byId("meso", a.unidade), p = u && byId("macro", u.periodo);
    return `<article class="card aula${prox === a ? " atual" : ""}"><div class="date"><b>${a.data ? dt(a.data).getDate() : "?"}</b><span>${a.data ? dt(a.data).toLocaleDateString("pt-PT", { month: "short" }) : ""}</span></div>
      <div class="body"><p class="muted">${p ? esc(p.titulo) + " › " : ""}${u ? `<a data-go="meso" data-u="${u.id}">${esc(u.titulo)}</a>` : "Sem unidade"} › Aula ${esc(a.sessao || "?")} ${prox === a ? '<span class="tag">próxima</span>' : ""}</p>
      <h3>${esc(a.sumario)}</h3>${list("Atividades", a.atividades, 0, 1)}${list("Estratégias", a.estrategias)}${list("Avaliação formativa", a.avaliacao)}${list("Materiais e links", a.materiais, 1)}${edBtns("micro", a.id)}</div></article>`; }).join("") || '<p class="muted">Nenhum plano de aula corresponde a este filtro.</p>'}</div>`;
}

function vGerir() {
  const n = S.nivel, lbl = { macro: "Item do Planeamento Anual", meso: "Unidade Didática", micro: "Plano de Aula" };
  let e = S.edit ? byId(S.edit.n, S.edit.id) || {} : {};
  if (!S.edit && n === "micro" && S.u) e = { unidade: S.u, data: hoje, sessao: String(D.micro.filter(a => a.unidade === S.u).length + 1) };
  if (!S.edit && n === "meso" && S.p) e = { periodo: S.p };
  return `<div class="bar seg">${["macro", "meso", "micro"].map(k => `<button class="${n === k ? "on" : ""}" data-nivel="${k}">${k[0].toUpperCase() + k.slice(1)}: ${lbl[k]}</button>`).join("")}</div>
  <form class="card frm"><h3>${S.edit ? "Editar" : "Novo"}: ${lbl[n]}</h3>${F[n].map(f => field(f, e)).join("")}
  <div class="row"><button type="submit" class="pri">${S.edit ? "Guardar alterações" : "Adicionar " + lbl[n].toLowerCase()}</button>${S.edit ? '<button type="button" data-cancel>Cancelar</button>' : ""}</div></form>
  <div class="card"><h3>Guardar e publicar</h3><p class="muted">As alterações ficam guardadas apenas neste navegador. Para os visitantes as verem, exporte o JSON e cole-o em DADOS no código, ou exporte CSV para o Google Sheets.</p>
  <div class="row"><button data-io="json">Exportar JSON</button><label class="btn">Importar JSON<input type="file" accept=".json,application/json" hidden data-io="imp"></label>
  <button data-io="csv">Exportar CSV (${n})</button><button data-io="reset">Repor dados de exemplo</button></div></div>`;
}
function field([k, t, ty, opt], e) {
  const v = esc(e[k] || ""); let i;
  if (ty === "select") i = `<select name="${k}">${opt.map(o => `<option value="${o}"${e[k] === o ? " selected" : ""}>${LBL[o]}</option>`).join("")}</select>`;
  else if (ty && ty.startsWith("ref:")) { const r = ty.slice(4), src = (r === "macro" ? periodos() : D[r].slice().sort(sortBy("inicio")));
    i = `<select name="${k}" required>${src.map(x => `<option value="${x.id}"${e[k] === x.id ? " selected" : ""}>${esc(x.titulo)}</option>`).join("")}</select>`; }
  else if (ty === "textarea") i = `<textarea name="${k}" rows="3">${v}</textarea>`;
  else i = `<input name="${k}" type="${ty || "text"}" value="${v}"${k === "titulo" || k === "sumario" ? " required" : ""}>`;
  return `<label class="${ty === "textarea" ? "full" : ""}">${t}${i}</label>`;
}

function crumb() {
  const u = S.u && byId("meso", S.u), p = byId("macro", S.p || (u && u.periodo));
  if (S.v === "gerir" || (!p && !u)) return "";
  return `<div class="crumb">A ver: ${p ? `<a data-go="meso" data-p="${p.id}">${esc(p.titulo)}</a>` : ""}${u ? ` › <a data-go="micro" data-u="${u.id}">${esc(u.titulo)}</a>` : ""}<button data-clear>Limpar filtro</button></div>`;
}

function render() {
  const tabs = [["macro", "Ano letivo"], ["meso", "Unidades didáticas"], ["micro", "Planos de aula"]];
  if (podeEditar()) tabs.push(["gerir", "Adicionar"]);
  root.innerHTML = `<style>${CSS}</style><div class="w"><header><h2>${esc(CONFIG.titulo)}</h2><p>Ano letivo ${esc(CONFIG.anoLetivo)}</p></header>
  ${S.aviso ? `<p class="aviso">${esc(S.aviso)}</p>` : ""}
  <nav>${tabs.map(([k, t], i) => `<button data-v="${k}" class="${S.v === k ? "on" : ""}">${i < 3 ? `<small>${["Macro", "Meso", "Micro"][i]}</small>` : ""}${t}</button>`).join("")}</nav>
  ${crumb()}<main>${({ macro: vMacro, meso: vMeso, micro: vMicro, gerir: vGerir })[S.v]()}</main></div>`;
  bind();
}

function dl(nm, txt, ty, bom) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([(bom ? "\ufeff" : "") + txt], { type: ty + ";charset=utf-8" }));
  a.download = nm; document.body.appendChild(a); a.click(); a.remove();
}

function bind() {
  $$("[data-v]").forEach(b => b.onclick = () => { S.v = b.dataset.v; S.edit = null; render(); });
  $$("[data-go]").forEach(b => b.onclick = () => { const d = b.dataset;
    if (d.u) { S.u = d.u; const u = byId("meso", d.u); S.p = u ? u.periodo : ""; } else if (d.p !== undefined) { S.p = d.p; S.u = ""; }
    S.v = d.go; render(); });
  const c = $("[data-clear]"); if (c) c.onclick = () => { S.p = S.u = ""; render(); };
  $$("select[data-f]").forEach(s => s.onchange = () => {
    if (s.dataset.f === "p") { S.p = s.value; S.u = ""; } else { S.u = s.value; const u = byId("meso", S.u); S.p = u ? u.periodo : ""; } render(); });
  const q = $("input[data-f=q]"); if (q) q.oninput = () => { S.q = q.value; render(); const i = $("input[data-f=q]"); i.focus(); i.setSelectionRange(S.q.length, S.q.length); };
  $$("[data-ed]").forEach(b => b.onclick = () => { S.edit = { n: b.dataset.ed, id: b.dataset.id }; S.nivel = b.dataset.ed; S.v = "gerir"; render(); });
  $$("[data-del]").forEach(b => b.onclick = () => { const n = b.dataset.del, id = b.dataset.id, x = byId(n, id);
    if (!confirm(`Apagar "${x.titulo || x.sumario}"?`)) return; D[n] = D[n].filter(y => y.id !== id); save(); render(); });
  $$("[data-nivel]").forEach(b => b.onclick = () => { S.nivel = b.dataset.nivel; S.edit = null; render(); });
  const f = $("form.frm"); if (f) f.onsubmit = ev => { ev.preventDefault();
    const o = Object.fromEntries(new FormData(f)), n = S.nivel;
    if (S.edit) Object.assign(byId(n, S.edit.id), o); else { o.id = { macro: "m", meso: "u", micro: "a" }[n] + Date.now().toString(36); D[n].push(o); }
    save(); S.edit = null;
    if (n === "micro") { S.v = "micro"; S.u = o.unidade; S.p = (byId("meso", o.unidade) || {}).periodo || ""; }
    else if (n === "meso") { S.v = "meso"; S.u = ""; S.p = o.periodo; } else { S.v = "macro"; S.p = S.u = ""; }
    render(); };
  const cc = $("[data-cancel]"); if (cc) cc.onclick = () => { S.edit = null; render(); };
  $$("button[data-io]").forEach(b => b.onclick = () => { const k = b.dataset.io;
    if (k === "json") dl("planeamento.json", JSON.stringify(D, null, 1), "application/json");
    if (k === "csv") { const n = S.nivel, cols = ["id", ...F[n].map(x => x[0])];
      dl(`planeamento-${n}.csv`, [cols.join(","), ...D[n].map(r => cols.map(c => '"' + String(r[c] || "").replace(/"/g, '""') + '"').join(","))].join("\n"), "text/csv", true); }
    if (k === "reset" && confirm("Repor os dados de exemplo? As alterações feitas neste navegador serão perdidas.")) { D = JSON.parse(JSON.stringify(DADOS)); save(); render(); } });
  const im = $("input[data-io=imp]"); if (im) im.onchange = () => { const r = new FileReader();
    r.onload = () => { try { const j = JSON.parse(String(r.result).replace(/^\ufeff/, "")); if (!j.macro || !j.meso || !j.micro) throw 0; D = j; save(); render(); } catch (e) { alert("O ficheiro não é um JSON de planeamento válido (precisa de macro, meso e micro)."); } };
    r.readAsText(im.files[0]); };
}

const CSS = `
:host{all:initial;display:block}
*{box-sizing:border-box}
.w{--ink:#1d5c96;--ink2:#e3edf6;--paper:#fff;--line:#dfe4ec;--tx:#1e2633;--mu:#5d6675;--amber:#d9952b;--red:#b8423a;--green:#2f7a55;
 font:15px/1.55 "Public Sans",system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:var(--tx);background:var(--paper);

 border-top:3px solid #0e2238;padding:clamp(14px,3vw,24px) 0 0;max-width:1120px;margin:0 auto}
h2,h3{font-family:"Barlow Condensed","Arial Narrow",system-ui,sans-serif;color:#0e2238;font-weight:700;letter-spacing:.01em}
h2{margin:0;font-size:1.9em;line-height:1.15}h3{margin:.15em 0 .4em;font-size:1.3em;line-height:1.2}
header p{margin:.25em 0 0;color:var(--mu)}
nav{display:flex;gap:6px;flex-wrap:wrap;margin:18px 0 14px;border-bottom:2px solid var(--ink);padding-bottom:0}
nav button{border:1px solid var(--line);border-bottom:0;border-radius:8px 8px 0 0;padding:8px 14px;background:#f7f8fb;display:grid;text-align:left;line-height:1.2}
nav button small{font-size:.72em;color:var(--mu)}
nav button.on{background:var(--ink);color:#fff;border-color:var(--ink)}nav button.on small{color:#c9d6ee}
button,.btn{font:inherit;font-size:.92em;border:1px solid var(--line);background:var(--paper);color:var(--tx);padding:7px 12px;border-radius:7px;cursor:pointer}
button:hover,.btn:hover{border-color:var(--ink)}
button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid #8fb0e6;outline-offset:1px}
.pri,.seg button.on{background:var(--ink);color:#fff;border-color:var(--ink)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:14px}
.list{display:grid;gap:12px}
.card{background:var(--paper);border:1px solid var(--line);border-radius:8px;padding:14px 16px}
.card.atual{border-color:var(--ink);box-shadow:inset 4px 0 0 var(--ink)}
.muted{color:var(--mu);font-size:.88em;margin:.15em 0}.nota{font-size:.9em;margin:.4em 0}
.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.tag{background:var(--ink);color:#fff;font-size:.72em;padding:2px 8px;border-radius:99px;vertical-align:middle}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
.chip{background:var(--ink2);border-color:transparent;color:var(--ink);font-size:.85em;padding:4px 10px;border-radius:99px}
.lnk{background:none;border:0;color:var(--ink);padding:4px 0;font-weight:600;text-decoration:underline;text-underline-offset:3px}
a{color:var(--ink);cursor:pointer}
.banda{position:relative;height:58px;background:#eef1f6;border-radius:6px;margin:6px 0 4px}
.banda>*{position:absolute}
.b-per{top:6px;height:30px;background:var(--ink);color:#fff;border:0;border-radius:4px;font-size:.8em;padding:0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:left}
.b-ferias,.b-avaliacao,.b-marco{bottom:6px;height:10px;border-radius:3px}
.b-ferias{background:var(--amber)}.b-avaliacao{background:var(--red);bottom:18px;height:6px}.b-marco{background:var(--green)}
.hoje{top:-6px;bottom:-6px;width:2px;background:var(--red)}.hoje em{position:absolute;top:-16px;left:-12px;font-size:.7em;color:var(--red);font-style:normal}
.legenda{font-size:.78em;color:var(--mu);margin:0 0 18px;display:flex;gap:6px 14px;flex-wrap:wrap;align-items:center}
.legenda span{display:inline-block;width:12px;height:8px;border-radius:2px;margin-right:-8px}
.k-per{background:var(--ink)}.k-ferias{background:var(--amber)}.k-avaliacao{background:var(--red)}.k-marco{background:var(--green)}
.sec{margin:26px 0 8px}
.tl{list-style:none;padding:0;margin:0;display:grid;gap:6px}
.tl li{display:flex;gap:10px;align-items:flex-start;background:var(--paper);border:1px solid var(--line);border-left:5px solid var(--mu);border-radius:6px;padding:8px 12px}
.tl li.ferias{border-left-color:var(--amber)}.tl li.avaliacao{border-left-color:var(--red)}.tl li.marco{border-left-color:var(--green)}
.tl .tx{flex:1}.tl .ed{margin:0}
.bar{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;align-items:end}
.bar label{min-width:200px;flex:1}
label{display:grid;gap:4px;font-size:.85em;color:var(--mu)}
input,select,textarea{font:inherit;font-size:.95em;color:var(--tx);background:var(--paper);border:1px solid var(--line);border-radius:7px;padding:7px 9px;width:100%}
.frm{display:grid;gap:10px;margin-bottom:14px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
.frm h3,.frm .full,.frm .row{grid-column:1/-1}
details{margin:6px 0}summary{cursor:pointer;font-weight:600;font-size:.9em}
details ul{margin:4px 0 0;padding-left:20px}
.prog{height:6px;background:var(--line);border-radius:99px;overflow:hidden;margin-top:6px}.prog i{display:block;height:100%;background:var(--green)}
.aula{display:flex;gap:14px}
.date{flex:0 0 58px;text-align:center;border:1px solid var(--line);border-top:5px solid var(--ink);border-radius:6px;padding:4px 0;height:fit-content;background:var(--paper)}
.date b{display:block;font-size:1.5em;line-height:1.1;color:var(--ink)}.date span{font-size:.78em;color:var(--mu)}
.body{flex:1;min-width:0}
.crumb{font-size:.88em;margin:0 0 12px;display:flex;gap:6px;align-items:center;flex-wrap:wrap;color:var(--mu)}
.crumb button{padding:2px 8px;font-size:.8em}
.ed{display:flex;gap:6px;margin-top:10px}.ed button{font-size:.78em;padding:3px 9px}
.aviso{background:#fff6e8;border:1px solid #f0c27a;padding:8px 12px;border-radius:6px}
@media(max-width:560px){.aula{flex-direction:column;gap:8px}.date{display:flex;gap:6px;align-items:baseline;padding:4px 10px;width:fit-content;flex:none}
 nav button{flex:1 1 40%}.b-per{font-size:.68em;padding:0 4px}}
`;

init();
})();
