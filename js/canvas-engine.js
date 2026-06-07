(function () {
  "use strict";
  window.Propterm = window.Propterm || {};

  var utils = Propterm.utils;

  function renderWidget(state, id) {
    if (!state.activeWidgets.includes(id)) return "";
    var definition = Propterm.widgetRegistry.get(id);
    if (!definition) return "";
    return definition.render(state.widgetData[id] || {}, utils);
  }

  function layoutMarkup(state) {
    var widget = function (id) { return renderWidget(state, id); };

    if (state.scene.layout === "transfer") {
      return '<main class="scene-layout transfer-layout">' +
        '<div class="transfer-primary">' + widget("packet-transfer") + widget("operation-log") + '</div>' +
        '<aside class="transfer-side">' + widget("data-fields") + widget("final-alert") + '</aside>' +
      '</main>';
    }

    if (state.scene.layout === "orbital") {
      return '<main class="scene-layout orbital-layout">' +
        '<section class="orbital-visual">' +
          '<div class="world-map" aria-hidden="true"><span class="map-land land-a"></span><span class="map-land land-b"></span>' +
          '<span class="map-land land-c"></span><i class="orbit-line"></i><b class="signal-point"></b></div>' +
          '<div class="globe" aria-hidden="true"><i></i><span></span></div>' +
          widget("signal-wave") +
        '</section>' +
        '<aside class="orbital-telemetry">' + widget("data-fields") + widget("operation-log") + widget("final-alert") + '</aside>' +
      '</main>';
    }

    return '<main class="scene-layout dossier-layout">' +
      '<section class="dossier-subject">' + widget("face-scan") + widget("identity-card") + '</section>' +
      '<section class="dossier-analysis">' + widget("match-score") + widget("data-fields") + widget("operation-log") + widget("final-alert") + '</section>' +
    '</main>';
  }

  function runtimeScript(mode) {
    var triggerCode = mode === "triggered"
      ? "document.body.classList.add('triggered');document.addEventListener('keydown',advance);document.addEventListener('click',advance);var step=0;function advance(){step+=1;document.body.style.setProperty('--step',step);if(step===1)document.body.classList.add('reveal-logs');if(step>1)document.body.classList.add('reveal-alert');}"
      : "document.body.classList.add('auto-play');";

    return "(function(){" +
      "var clock=document.getElementById('scene-clock');" +
      "function tick(){var now=new Date();clock.textContent=now.toTimeString().slice(0,8)+' UTC';}" +
      "tick();setInterval(tick,1000);" +
      triggerCode +
    "}());";
  }

  function sceneCss() {
    return [
      "*{box-sizing:border-box}",
      ":root{--primary:#e7a43a;--secondary:#48c5d6;--danger:#ff5e57;--step:0}",
      "html,body{width:100%;height:100%;margin:0;background:#020304;color:#d7dde0;overflow:hidden}",
      "body{position:relative;font-family:Consolas,'Courier New',monospace;background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--primary) 5%,#020304),#020304 64%)}",
      "body:before{content:'';position:fixed;inset:0;z-index:20;pointer-events:none;background:repeating-linear-gradient(0deg,transparent 0 3px,rgba(0,0,0,.17) 3px 4px)}",
      "body:after{content:'';position:fixed;inset:0;z-index:19;pointer-events:none;box-shadow:inset 0 0 140px #000}",
      ".scene-header{height:76px;padding:14px 28px;border-bottom:1px solid color-mix(in srgb,var(--primary) 28%,transparent);display:flex;align-items:center;justify-content:space-between;background:rgba(0,0,0,.38)}",
      ".system-id span,.header-meta span,.widget-kicker{display:block;color:color-mix(in srgb,var(--primary) 68%,#6a7276);font-size:9px;letter-spacing:.18em}",
      ".system-id strong{display:block;margin-top:5px;color:var(--primary);font-size:17px;letter-spacing:.16em}",
      ".header-meta{text-align:right}.header-meta strong{display:block;margin-top:5px;color:#dce1e3;font-size:15px;letter-spacing:.08em}",
      ".scene-layout{height:calc(100% - 108px);padding:22px 28px;gap:22px}.widget{min-width:0}",
      ".scene-footer{height:32px;padding:0 28px;border-top:1px solid rgba(255,255,255,.07);display:flex;align-items:center;justify-content:space-between;color:#465057;font-size:8px;letter-spacing:.16em}",
      ".scene-footer b{color:var(--secondary);font-weight:400}",
      ".identity-card{padding:18px 0;border-top:1px solid color-mix(in srgb,var(--primary) 35%,transparent)}",
      ".identity-code{margin-top:14px;color:var(--secondary);font-size:10px;letter-spacing:.12em}",
      ".identity-card h2{margin:7px 0 6px;color:#f1f3f4;font-size:31px;font-weight:400;letter-spacing:.08em}",
      ".identity-card p{margin:0;color:#758087;font-size:10px;line-height:1.6}",
      ".identity-bars{display:flex;gap:4px;margin-top:18px}.identity-bars i{height:18px;background:var(--primary);opacity:.45}.identity-bars i:nth-child(1){width:11%}.identity-bars i:nth-child(2){width:24%;opacity:.8}.identity-bars i:nth-child(3){width:7%}.identity-bars i:nth-child(4){width:31%;opacity:.65}.identity-bars i:nth-child(5){width:15%}",
      ".face-scan{position:relative}.scan-grid{position:relative;min-height:260px;border:1px solid color-mix(in srgb,var(--secondary) 34%,transparent);overflow:hidden;background:linear-gradient(rgba(72,197,214,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(72,197,214,.08) 1px,transparent 1px);background-size:30px 30px}",
      ".scan-silhouette{position:absolute;left:50%;top:48%;width:112px;height:168px;transform:translate(-50%,-50%);border:1px solid rgba(215,221,224,.24);border-radius:48% 48% 42% 42%;box-shadow:0 0 50px rgba(72,197,214,.06)}",
      ".scan-silhouette:after{content:'';position:absolute;left:50%;bottom:-42px;width:180px;height:90px;transform:translateX(-50%);border:1px solid rgba(215,221,224,.18);border-radius:50% 50% 0 0}",
      ".scan-line{position:absolute;left:0;right:0;height:1px;background:var(--secondary);box-shadow:0 0 14px var(--secondary);animation:scan 5s ease-in-out infinite}",
      "@keyframes scan{0%,100%{top:8%;opacity:.25}50%{top:88%;opacity:.85}}",
      ".scan-corner{position:absolute;width:20px;height:20px;border-color:var(--primary)}.c1{left:12px;top:12px;border-left:1px solid;border-top:1px solid}.c2{right:12px;top:12px;border-right:1px solid;border-top:1px solid}.c3{left:12px;bottom:12px;border-left:1px solid;border-bottom:1px solid}.c4{right:12px;bottom:12px;border-right:1px solid;border-bottom:1px solid}",
      ".scan-meta{display:flex;justify-content:space-between;margin-top:8px;color:#616d73;font-size:8px;letter-spacing:.12em}.scan-meta strong{color:var(--secondary);font-weight:400}",
      ".match-score{padding:17px 18px;border:1px solid color-mix(in srgb,var(--primary) 26%,transparent);background:rgba(255,255,255,.015)}",
      ".match-score>div:first-child{display:flex;align-items:flex-end;justify-content:space-between;color:#69757b;font-size:9px}.match-score strong{color:var(--primary);font-size:27px;font-weight:400}",
      ".score-track{height:4px;margin-top:11px;background:#151b1e}.score-track i{display:block;height:100%;background:var(--primary);box-shadow:0 0 10px color-mix(in srgb,var(--primary) 45%,transparent)}.match-score p{margin:9px 0 0;color:var(--secondary);font-size:8px;letter-spacing:.12em}",
      ".data-fields{border-top:1px solid rgba(255,255,255,.08)}.data-fields .widget-kicker{padding:11px 0}",
      ".data-row{min-height:29px;border-top:1px solid rgba(255,255,255,.05);display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:9px}.data-row span{color:#616c72}.data-row strong{color:#c5cccf;font-weight:400;text-align:right}",
      ".operation-log{min-height:0;padding:14px 16px;border-left:1px solid color-mix(in srgb,var(--secondary) 30%,transparent);background:rgba(0,0,0,.22);overflow:hidden}",
      ".log-lines{margin-top:10px}.log-line{padding:5px 0;color:#69757b;font-size:9px;opacity:.42}.log-line span{display:inline-block;width:28px;color:var(--secondary)}",
      ".auto-play .log-line{animation:logReveal .5s both;animation-delay:calc(var(--delay) * 1.1s)}.triggered .log-line{opacity:.08}.triggered.reveal-logs .log-line{opacity:.55;transition:opacity .4s}.triggered.reveal-logs .log-line:last-child{color:#cbd2d5;opacity:1}",
      "@keyframes logReveal{to{color:#cbd2d5;opacity:1}}",
      ".final-alert{position:relative;padding:15px 16px;border:1px solid color-mix(in srgb,var(--primary) 42%,transparent);display:flex;gap:13px;align-items:center;background:color-mix(in srgb,var(--primary) 5%,transparent)}",
      ".final-alert>i{width:7px;height:34px;background:var(--primary);box-shadow:0 0 12px color-mix(in srgb,var(--primary) 45%,transparent)}.final-alert span{display:block;color:#6c777d;font-size:8px;letter-spacing:.15em}.final-alert strong{display:block;margin-top:3px;color:var(--primary);font-size:14px;letter-spacing:.08em}.final-alert p{margin:3px 0 0;color:#6e797f;font-size:8px}",
      ".auto-play .final-alert{animation:alertIn .5s 6.2s both}.triggered .final-alert{opacity:.12}.triggered.reveal-alert .final-alert{opacity:1;transition:opacity .4s}",
      "@keyframes alertIn{from{opacity:.2}to{opacity:1;box-shadow:0 0 25px color-mix(in srgb,var(--primary) 10%,transparent)}}",
      ".dossier-layout{display:grid;grid-template-columns:minmax(280px,.78fr) minmax(360px,1.22fr)}.dossier-subject,.dossier-analysis{min-height:0}.dossier-analysis{display:grid;grid-template-rows:auto auto 1fr auto;gap:13px}",
      ".transfer-layout{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(270px,.45fr)}.transfer-primary{display:grid;grid-template-rows:auto 1fr;gap:20px}.transfer-side{display:grid;grid-template-rows:1fr auto;gap:20px;padding-left:20px;border-left:1px solid rgba(255,255,255,.08)}",
      ".packet-transfer{padding:24px;border:1px solid color-mix(in srgb,var(--primary) 32%,transparent);background:linear-gradient(90deg,color-mix(in srgb,var(--primary) 5%,transparent),transparent)}",
      ".transfer-head{display:flex;justify-content:space-between;color:#79858b;font-size:10px}.transfer-head strong{color:var(--primary);font-size:24px;font-weight:400}.packet-lane{display:grid;grid-template-columns:repeat(18,1fr);gap:5px;margin:24px 0}.packet-lane i{height:46px;border:1px solid #20292d;background:#090c0e}.packet-lane i.filled{border-color:color-mix(in srgb,var(--primary) 48%,transparent);background:color-mix(in srgb,var(--primary) 35%,#07100e);box-shadow:inset 0 -10px 18px rgba(0,0,0,.3)}",
      ".checksum{color:#59666c;font-size:9px;letter-spacing:.12em}.checksum span{float:right;color:var(--secondary)}",
      ".transfer-layout .operation-log{padding:24px;border:1px solid rgba(255,255,255,.07);border-left:1px solid color-mix(in srgb,var(--secondary) 30%,transparent)}",
      ".orbital-layout{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(280px,.55fr)}.orbital-visual{position:relative;min-height:0;border-right:1px solid rgba(255,255,255,.07);padding-right:22px}.orbital-telemetry{display:grid;grid-template-rows:auto 1fr auto;gap:16px}",
      ".world-map{position:absolute;inset:0 22px 180px 0;overflow:hidden;border:1px solid rgba(101,184,232,.13);background:linear-gradient(rgba(101,184,232,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(101,184,232,.05) 1px,transparent 1px);background-size:8.33% 16.66%}",
      ".map-land{position:absolute;display:block;border:1px solid rgba(101,184,232,.2);background:rgba(101,184,232,.035);filter:blur(.2px)}.land-a{left:10%;top:24%;width:28%;height:31%;clip-path:polygon(0 20%,35% 0,72% 18%,100% 8%,89% 62%,56% 100%,23% 78%)}.land-b{left:43%;top:15%;width:21%;height:46%;clip-path:polygon(19% 0,100% 14%,78% 50%,90% 100%,31% 78%,0 36%)}.land-c{right:6%;top:34%;width:24%;height:26%;clip-path:polygon(0 25%,48% 0,100% 42%,79% 100%,22% 81%)}",
      ".orbit-line{position:absolute;left:4%;top:47%;width:90%;height:28%;border-top:1px solid var(--secondary);border-radius:50%;transform:rotate(-8deg);opacity:.5}.signal-point{position:absolute;left:68%;top:35%;width:6px;height:6px;border-radius:50%;background:var(--primary);box-shadow:0 0 0 8px rgba(101,184,232,.08),0 0 22px var(--primary);animation:pulse 2.4s infinite}",
      "@keyframes pulse{50%{box-shadow:0 0 0 16px rgba(101,184,232,0),0 0 28px var(--primary)}}",
      ".globe{position:absolute;right:7%;top:10%;width:170px;height:170px;border:1px solid rgba(101,184,232,.35);border-radius:50%;box-shadow:inset -24px -8px 40px rgba(0,0,0,.7),0 0 40px rgba(101,184,232,.05);overflow:hidden}.globe:before,.globe:after{content:'';position:absolute;inset:12% 35%;border:1px solid rgba(101,184,232,.18);border-radius:50%}.globe:after{inset:35% 5%;}.globe i{position:absolute;inset:-50%;background:linear-gradient(90deg,transparent 46%,rgba(101,184,232,.16) 50%,transparent 54%);animation:globeScan 7s linear infinite}.globe span{position:absolute;left:20%;top:32%;width:48%;height:30%;border:1px solid rgba(230,196,107,.22);clip-path:polygon(0 26%,35% 0,100% 23%,70% 100%,20% 75%)}",
      "@keyframes globeScan{to{transform:rotate(360deg)}}",
      ".signal-wave{position:absolute;left:0;right:22px;bottom:0;height:165px;padding-top:10px;border-top:1px solid rgba(255,255,255,.08)}.signal-wave svg{width:100%;height:105px}.wave-grid{fill:none;stroke:rgba(101,184,232,.08);stroke-width:1}.wave-line{fill:none;stroke:var(--primary);stroke-width:1.4;filter:drop-shadow(0 0 4px var(--primary));stroke-dasharray:900;animation:waveDraw 5s linear infinite}@keyframes waveDraw{from{stroke-dashoffset:900}to{stroke-dashoffset:0}}",
      ".wave-meta{display:flex;justify-content:space-between;color:#69767d;font-size:9px}.wave-meta strong{color:var(--secondary);font-weight:400}",
      "@media(max-width:800px){.scene-header{height:64px;padding:10px 16px}.scene-layout{height:calc(100% - 90px);padding:14px 16px;gap:12px}.scene-footer{height:26px;padding:0 16px}.dossier-layout,.transfer-layout,.orbital-layout{grid-template-columns:1fr 1fr}.identity-card h2{font-size:21px}.scan-grid{min-height:190px}.packet-lane{gap:2px}.packet-lane i{height:32px}.globe{width:120px;height:120px}}"
    ].join("");
  }

  function buildDocument(state) {
    var scene = state.scene;
    var e = utils.escapeHtml;
    var title = e(scene.label + " // PROPTERM");
    var styleVars = "--primary:" + scene.accents.primary + ";--secondary:" + scene.accents.secondary + ";--danger:" + scene.accents.danger;

    return "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\">" +
      "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">" +
      "<title>" + title + "</title><style>" + sceneCss() + "</style></head>" +
      "<body class=\"scene-" + e(scene.id) + "\" style=\"" + styleVars + "\">" +
      '<header class="scene-header"><div class="system-id"><span>PROPTERM / FICTIONAL OPERATIONS DISPLAY</span><strong>' +
      e(scene.label.toUpperCase()) + '</strong></div><div class="header-meta"><span>LOCAL SCENE CLOCK</span><strong id="scene-clock">00:00:00 UTC</strong></div></header>' +
      layoutMarkup(state) +
      '<footer class="scene-footer"><span>SIMULATION STATUS <b>STABLE</b></span><span>OFFLINE PROP DISPLAY / NO LIVE SYSTEM CONNECTION</span></footer>' +
      "<script>" + runtimeScript(state.playbackMode) + "<\/script></body></html>";
  }

  Propterm.canvasEngine = { buildDocument: buildDocument };
  // TODO: Add selectable layout templates without moving layout decisions into widget renderers.
}());
