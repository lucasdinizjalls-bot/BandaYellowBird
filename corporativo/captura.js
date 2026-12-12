/* Yellowbird · janelinha de captura antes do WhatsApp (página corporativa) */
(function () {
  if (window.__ybCaptura) return;
  window.__ybCaptura = true;

  var SHEET_URL = "https://script.google.com/macros/s/AKfycbz8FSJmWLd8OOZroLKjN_oKcxV6k-FsOQPzwPYjApRHDghu_SooICr7OC4zGofZNkTGYg/exec";
  var WA_NUMBER = "5521982311057";

  var css = [
    ".ybm-overlay{position:fixed;inset:0;z-index:2147483000;background:rgba(10,8,6,.78);display:flex;align-items:center;justify-content:center;padding:12px;opacity:0;transition:opacity .2s ease;-webkit-tap-highlight-color:transparent}",
    ".ybm-overlay.ybm-open{opacity:1}",
    ".ybm-overlay[hidden]{display:none}",
    ".ybm-box{position:relative;width:100%;max-width:440px;max-height:calc(100dvh - 24px);overflow-y:auto;background:#14110D;border:1px solid #352F25;border-top:3px solid #F2C230;color:#F6F2EA;font-family:Archivo,Helvetica,sans-serif;padding:22px 20px 16px;box-shadow:0 24px 60px rgba(0,0,0,.5);transform:translateY(12px);transition:transform .25s cubic-bezier(.2,.7,.3,1)}",
    ".ybm-open .ybm-box{transform:none}",
    ".ybm-x{position:absolute;top:6px;right:6px;width:44px;height:44px;border:0;background:transparent;color:#DCD5C7;font-size:26px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center}",
    ".ybm-x:hover,.ybm-x:focus-visible{color:#F2C230}",
    ".ybm-kicker{font-family:'DM Mono',monospace;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:#F2C230;margin:0 44px 8px 0}",
    ".ybm-title{font-family:'Cormorant Garamond',Georgia,serif;font-weight:500;font-size:28px;line-height:1.05;margin:0 40px 8px 0;color:#F6F2EA}",
    ".ybm-sub{font-size:14px;line-height:1.45;color:#DCD5C7;margin:0 0 14px}",
    ".ybm-field{margin:0 0 10px}",
    ".ybm-label{display:block;font-size:12.5px;font-weight:600;color:#F6F2EA;margin:0 0 5px}",
    ".ybm-label small{font-weight:400;color:#A39A8A}",
    ".ybm-input{display:block;width:100%;min-height:48px;padding:0 14px;background:#211C16;border:1.5px solid #4A4235;border-radius:0;color:#F6F2EA;font:500 16px/1.2 Archivo,Helvetica,sans-serif;-webkit-appearance:none;appearance:none;color-scheme:dark}",
    ".ybm-input:focus{outline:none;border-color:#F2C230}",
    ".ybm-input[aria-invalid=true]{border-color:#FF8A73}",
    ".ybm-input:disabled{opacity:.45}",
    ".ybm-err{display:none;font-size:12.5px;color:#FF8A73;margin:5px 0 0}",
    ".ybm-err.ybm-show{display:block}",
    ".ybm-check{display:flex;align-items:flex-start;gap:10px;min-height:40px;padding:6px 0;font-size:13.5px;line-height:1.35;color:#DCD5C7;cursor:pointer}",
    ".ybm-check input{flex:0 0 auto;width:22px;height:22px;margin:0;accent-color:#F2C230;cursor:pointer}",
    ".ybm-btn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:56px;margin:10px 0 0;border:0;background:#F2C230;color:#14110D;font:700 16px/1 Archivo,Helvetica,sans-serif;cursor:pointer;transition:background .2s ease}",
    ".ybm-btn:hover,.ybm-btn:focus-visible{background:#F6F2EA}",
    ".ybm-btn:disabled{opacity:.7;cursor:default}",
    ".ybm-note{font-size:11.5px;line-height:1.4;color:#A39A8A;text-align:center;margin:10px 0 0}",
    "html.ybm-lock,html.ybm-lock body{overflow:hidden}",
    "@media (max-height:700px){.ybm-box{padding:18px 18px 12px}.ybm-title{font-size:25px}.ybm-sub{font-size:13.5px;margin-bottom:10px}.ybm-field{margin-bottom:8px}.ybm-input{min-height:46px}.ybm-check{min-height:36px;padding:4px 0}}",
    "@media (max-height:600px){.ybm-kicker{display:none}.ybm-title{font-size:23px;margin-bottom:6px}.ybm-sub{font-size:13px;line-height:1.35}.ybm-label{margin-bottom:3px}.ybm-input{min-height:44px}.ybm-btn{min-height:50px;margin-top:6px}.ybm-note{margin-top:6px}}"
  ].join("\n");

  var html =
    '<div class="ybm-box" role="dialog" aria-modal="true" aria-labelledby="ybm-title" aria-describedby="ybm-sub">' +
      '<button type="button" class="ybm-x" aria-label="Fechar">&times;</button>' +
      '<p class="ybm-kicker">Yellowbird · Eventos corporativos</p>' +
      '<h2 class="ybm-title" id="ybm-title">Falta pouco para o seu orçamento</h2>' +
      '<p class="ybm-sub" id="ybm-sub">Deixe seu contato e já te levamos para o WhatsApp. Se preferir, a nossa equipe te chama.</p>' +
      '<form novalidate>' +
        '<div class="ybm-field">' +
          '<label class="ybm-label" for="ybm-nome">Nome</label>' +
          '<input class="ybm-input" id="ybm-nome" name="nome" type="text" autocomplete="name" autocapitalize="words" required>' +
          '<p class="ybm-err" id="ybm-nome-err">Escreva o seu nome.</p>' +
        '</div>' +
        '<div class="ybm-field">' +
          '<label class="ybm-label" for="ybm-tel">WhatsApp com DDD</label>' +
          '<input class="ybm-input" id="ybm-tel" name="whatsapp" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="(21) 99999-9999" maxlength="15" required>' +
          '<p class="ybm-err" id="ybm-tel-err">Confira o número: são 10 ou 11 dígitos, com DDD.</p>' +
        '</div>' +
        '<div class="ybm-field">' +
          '<label class="ybm-label" for="ybm-data">Data do evento <small>(opcional)</small></label>' +
          '<input class="ybm-input" id="ybm-data" name="data" type="date">' +
          '<label class="ybm-check"><input type="checkbox" id="ybm-semdata"> Ainda não tenho a data</label>' +
        '</div>' +
        '<label class="ybm-check"><input type="checkbox" id="ybm-ok" required> Autorizo a Yellowbird a entrar em contato comigo pelo WhatsApp.</label>' +
        '<p class="ybm-err" id="ybm-ok-err">Marque a autorização para continuar.</p>' +
        '<button type="submit" class="ybm-btn">Continuar no WhatsApp <span aria-hidden="true">→</span></button>' +
        '<p class="ybm-note">Não enviamos spam. Seus dados são usados só para o orçamento.</p>' +
      '</form>' +
    '</div>';

  var overlay, form, nome, tel, data, semdata, ok, btn, lastFocus, pushed = false, sending = false;

  function digits(s) { return String(s || "").replace(/\D/g, ""); }

  function maskPhone(v) {
    var d = digits(v).slice(0, 11);
    if (d.length <= 2) return d.length ? "(" + d : "";
    var ddd = d.slice(0, 2), rest = d.slice(2);
    if (d.length <= 6) return "(" + ddd + ") " + rest;
    if (d.length <= 10) return "(" + ddd + ") " + rest.slice(0, 4) + "-" + rest.slice(4);
    return "(" + ddd + ") " + rest.slice(0, 5) + "-" + rest.slice(5);
  }

  function param(name) {
    try { return new URLSearchParams(window.location.search).get(name) || ""; } catch (e) { return ""; }
  }

  function setErr(input, errId, show) {
    var el = document.getElementById(errId);
    if (el) el.classList.toggle("ybm-show", !!show);
    if (input) input.setAttribute("aria-invalid", show ? "true" : "false");
  }

  function build() {
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);

    overlay = document.createElement("div");
    overlay.className = "ybm-overlay";
    overlay.hidden = true;
    overlay.innerHTML = html;
    document.body.appendChild(overlay);

    form = overlay.querySelector("form");
    nome = overlay.querySelector("#ybm-nome");
    tel = overlay.querySelector("#ybm-tel");
    data = overlay.querySelector("#ybm-data");
    semdata = overlay.querySelector("#ybm-semdata");
    ok = overlay.querySelector("#ybm-ok");
    btn = overlay.querySelector(".ybm-btn");

    overlay.addEventListener("click", function (e) { if (e.target === overlay) requestClose(); });
    overlay.querySelector(".ybm-x").addEventListener("click", requestClose);
    overlay.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); requestClose(); }
      if (e.key === "Tab") trapTab(e);
    });

    tel.addEventListener("input", function () {
      tel.value = maskPhone(tel.value);
      if (tel.getAttribute("aria-invalid") === "true") {
        var n = digits(tel.value).length;
        if (n === 10 || n === 11) setErr(tel, "ybm-tel-err", false);
      }
    });
    nome.addEventListener("input", function () { if (nome.value.trim()) setErr(nome, "ybm-nome-err", false); });
    ok.addEventListener("change", function () { if (ok.checked) setErr(ok, "ybm-ok-err", false); });
    semdata.addEventListener("change", function () {
      if (semdata.checked) { data.value = ""; data.disabled = true; } else { data.disabled = false; }
    });
    data.addEventListener("change", function () { if (data.value) { semdata.checked = false; data.disabled = false; } });

    form.addEventListener("submit", onSubmit);
  }

  function focusables() {
    return Array.prototype.filter.call(
      overlay.querySelectorAll("button, input, [href], [tabindex]:not([tabindex='-1'])"),
      function (el) { return !el.disabled && el.offsetParent !== null; }
    );
  }

  function trapTab(e) {
    var f = focusables();
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function open() {
    if (!overlay) build();
    if (!overlay.hidden) return;
    lastFocus = document.activeElement;
    sending = false;
    btn.disabled = false;
    btn.firstChild.nodeValue = "Continuar no WhatsApp ";
    overlay.hidden = false;
    document.documentElement.classList.add("ybm-lock");
    requestAnimationFrame(function () { overlay.classList.add("ybm-open"); });
    try { history.pushState({ ybModal: 1 }, ""); pushed = true; } catch (e) { pushed = false; }
    setTimeout(function () { try { nome.focus({ preventScroll: true }); } catch (e) { nome.focus(); } }, 60);
  }

  function hide() {
    if (!overlay || overlay.hidden) return;
    overlay.classList.remove("ybm-open");
    overlay.hidden = true;
    document.documentElement.classList.remove("ybm-lock");
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }

  function requestClose() {
    if (pushed) { pushed = false; history.back(); } else { hide(); }
  }

  window.addEventListener("popstate", function () {
    if (overlay && !overlay.hidden) { pushed = false; hide(); }
  });

  function onSubmit(e) {
    e.preventDefault();
    if (sending) return;

    var n = nome.value.trim();
    var t = digits(tel.value);
    var bad = null;
    setErr(nome, "ybm-nome-err", !n); if (!n) bad = bad || nome;
    var telOk = t.length === 10 || t.length === 11;
    setErr(tel, "ybm-tel-err", !telOk); if (!telOk) bad = bad || tel;
    setErr(ok, "ybm-ok-err", !ok.checked); if (!ok.checked) bad = bad || ok;
    if (bad) { bad.focus(); return; }

    sending = true;
    btn.disabled = true;
    btn.firstChild.nodeValue = "Abrindo o WhatsApp… ";

    var dataIso = semdata.checked ? "" : (data.value || "");
    var payload = {
      nome: n,
      whatsapp: t,
      data: dataIso,
      quando: semdata.checked ? "Ainda não tenho a data" : "",
      local: "",
      convidados: "",
      clima: "",
      investimento: "",
      faixa: "B",
      pagina: "corporativo",
      origem: {
        utm_source: param("utm_source"),
        utm_medium: param("utm_medium"),
        utm_campaign: param("utm_campaign"),
        utm_content: param("utm_content"),
        fbclid: param("fbclid")
      }
    };

    // a) planilha (sem esperar resposta; se falhar, segue para o WhatsApp)
    try {
      fetch(SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
        keepalive: true
      }).catch(function () {});
    } catch (err) {}

    // b) Pixel: Lead uma vez por envio
    try { if (window.fbq) window.fbq("track", "Lead"); } catch (err) {}

    // c) WhatsApp na mesma aba
    var msg = "Oi! Sou " + n + " e vim pelo site. Quero saber a disponibilidade da Yellowbird para um evento da minha empresa";
    if (dataIso) {
      var p = dataIso.split("-");
      if (p.length === 3) msg += " no dia " + p[2] + "/" + p[1] + "/" + p[0];
    }
    msg += ".";
    var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
    window.__ybLastWaUrl = url;
    // pausa curta para o Pixel registrar o Lead antes de sair da página
    setTimeout(function () { window.location.href = url; }, 300);
  }

  // Todos os links de WhatsApp da página abrem a janelinha (Contact no clique)
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href*="wa.me"],a[href*="api.whatsapp.com"],a[href*="whatsapp://"]') : null;
    if (!a) return;
    e.preventDefault();
    e.stopPropagation();
    try { if (window.fbq) window.fbq("track", "Contact"); } catch (err) {}
    open();
  }, true);
})();
