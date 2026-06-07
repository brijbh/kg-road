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
        '<section class="transfer-left">' + widget("payload-manifest") + widget("integrity-matrix") + '</section>' +
        '<section class="transfer-center">' + widget("packet-transfer") + widget("relay-route") + '</section>' +
        '<aside class="transfer-right">' + widget("risk-monitor") + '</aside>' +
        '<section class="transfer-bottom">' + widget("operation-log") + widget("final-alert") + '</section>' +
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
      '<section class="person-top">' +
        '<div class="person-profile">' + widget("face-scan") + widget("identity-card") + '</div>' +
        widget("geo-track") +
      '</section>' +
      '<section class="person-middle">' + widget("match-score") + widget("movement-timeline") + '</section>' +
      widget("operation-log") +
      widget("final-alert") +
    '</main>';
  }

  function runtimeScript(mode) {
    var scoreCode = "function runScore(){document.querySelectorAll('.score-value,.transfer-percent').forEach(function(node){var target=Number(node.dataset.score||node.dataset.progress)||0;var start=performance.now();function frame(now){var progress=Math.min(1,(now-start)/2200);var eased=1-Math.pow(1-progress,3);node.textContent=(target*eased).toFixed(target%1?1:0)+'%';if(progress<1)requestAnimationFrame(frame);}requestAnimationFrame(frame);});}";
    var packetCode = "function runPacketWriter(){var status=document.getElementById('copy-status-line');var stateNode=document.querySelector('.copy-status');var state=stateNode?stateNode.dataset.transferState:'in-progress';if(state==='completed'){document.body.classList.add('transfer-completed');return;}if(state==='failed'){document.body.classList.add('transfer-failed');return;}var lanes=[].slice.call(document.querySelectorAll('.packet-lane.writing'));if(!lanes.length)return;var messages=['WRITING SEGMENT 0142','COPYING BLOCK GROUP 08F4','SEALING PACKET GROUP','VERIFYING MIRROR BUFFER'];var step=0;function tick(){lanes.forEach(function(lane,laneIndex){lane.classList.toggle('active-write',laneIndex===step%lanes.length);[].slice.call(lane.querySelectorAll('.pending')).forEach(function(block,index){block.classList.toggle('writing-now',index===step%3);block.classList.toggle('ghost-filled',index<step%4);});});if(status)status.textContent=messages[step%messages.length]+' // LANE '+String(step%lanes.length+1).padStart(2,'0');step+=1;}tick();setInterval(tick,1600);}";
    var triggerCode = mode === "triggered"
      ? "document.body.classList.add('triggered');document.addEventListener('keydown',advance);document.addEventListener('click',advance);var step=0;function advance(){step+=1;document.body.style.setProperty('--step',step);if(step===1){document.body.classList.add('reveal-logs');runScore();}if(step>1)document.body.classList.add('reveal-alert');}"
      : "document.body.classList.add('auto-play');setTimeout(runScore,700);";

    return "(function(){" +
      "var clock=document.getElementById('scene-clock');" +
      "function tick(){var now=new Date();clock.textContent=now.toTimeString().slice(0,8)+' UTC';}" +
      "tick();setInterval(tick,1000);" +
      scoreCode +
      packetCode +
      "runPacketWriter();" +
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
      ".scene-layout{width:100%;height:calc(100% - 108px);min-width:0;padding:22px 28px;gap:22px;overflow:hidden}.widget{min-width:0;min-height:0}",
      ".scene-footer{height:32px;padding:0 28px;border-top:1px solid rgba(255,255,255,.07);display:flex;align-items:center;justify-content:space-between;color:#465057;font-size:8px;letter-spacing:.16em}",
      ".scene-footer b{color:var(--secondary);font-weight:400}",
      ".identity-card{padding:13px 0 0;border-top:1px solid color-mix(in srgb,var(--primary) 35%,transparent)}",
      ".identity-code{margin-top:14px;color:var(--secondary);font-size:10px;letter-spacing:.12em}",
      ".identity-card h2{margin:5px 0 2px;color:#f1f3f4;font-size:24px;font-weight:400;letter-spacing:.08em}",
      ".identity-alias{margin:0 0 9px;color:#758087;font-size:9px;line-height:1.4}",
      ".identity-grid{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid rgba(255,255,255,.06)}.identity-grid span{padding:5px 4px 4px 0;border-bottom:1px solid rgba(255,255,255,.05);color:#566168;font-size:7px;letter-spacing:.1em}.identity-grid strong{display:block;margin-top:2px;color:#c2c9cc;font-size:8px;font-weight:400;letter-spacing:.04em}.identity-grid .wide{grid-column:1/-1}",
      ".face-scan{position:relative}.scan-grid{position:relative;min-height:260px;border:1px solid color-mix(in srgb,var(--secondary) 34%,transparent);overflow:hidden;background:linear-gradient(rgba(72,197,214,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(72,197,214,.08) 1px,transparent 1px);background-size:30px 30px}",
      ".subject-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.12) brightness(.72);opacity:.86}",
      ".biometric-overlay{position:absolute;inset:0;background:linear-gradient(90deg,transparent 49.5%,rgba(72,197,214,.18) 50%,transparent 50.5%),linear-gradient(transparent 49.5%,rgba(72,197,214,.18) 50%,transparent 50.5%);background-size:56px 56px;mix-blend-mode:screen;pointer-events:none}",
      ".scan-silhouette{position:absolute;left:50%;top:48%;width:112px;height:168px;transform:translate(-50%,-50%);border:1px solid rgba(215,221,224,.24);border-radius:48% 48% 42% 42%;box-shadow:0 0 50px rgba(72,197,214,.06)}",
      ".scan-silhouette:after{content:'';position:absolute;left:50%;bottom:-42px;width:180px;height:90px;transform:translateX(-50%);border:1px solid rgba(215,221,224,.18);border-radius:50% 50% 0 0}",
      ".scan-line{position:absolute;left:0;right:0;height:1px;background:var(--secondary);box-shadow:0 0 14px var(--secondary);animation:scan 5s ease-in-out infinite}",
      "@keyframes scan{0%,100%{top:8%;opacity:.25}50%{top:88%;opacity:.85}}",
      ".scan-corner{position:absolute;width:20px;height:20px;border-color:var(--primary)}.c1{left:12px;top:12px;border-left:1px solid;border-top:1px solid}.c2{right:12px;top:12px;border-right:1px solid;border-top:1px solid}.c3{left:12px;bottom:12px;border-left:1px solid;border-bottom:1px solid}.c4{right:12px;bottom:12px;border-right:1px solid;border-bottom:1px solid}",
      ".scan-status{position:absolute;left:9px;right:9px;bottom:25px;padding:6px 8px;background:rgba(0,0,0,.7);border-left:2px solid var(--secondary);font-size:7px;letter-spacing:.1em}.scan-status span,.scan-status b{display:block}.scan-status b{margin-top:2px;color:var(--secondary);font-weight:400}",
      ".scan-meta{display:flex;justify-content:space-between;margin-top:6px;color:#616d73;font-size:7px;letter-spacing:.1em}.scan-meta strong{color:var(--secondary);font-weight:400}",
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
      ".alert-success{--alert-color:#65d69c}.alert-warning{--alert-color:#e7a43a}.alert-danger{--alert-color:#ff625c}.alert-neutral{--alert-color:#48c5d6}.final-alert[class*='alert-']{border-color:color-mix(in srgb,var(--alert-color) 45%,transparent);background:color-mix(in srgb,var(--alert-color) 5%,transparent)}.final-alert[class*='alert-']>i{background:var(--alert-color);box-shadow:0 0 12px color-mix(in srgb,var(--alert-color) 45%,transparent)}.final-alert[class*='alert-'] strong{color:var(--alert-color)}",
      ".dossier-layout{display:grid;grid-template-rows:minmax(0,1fr) minmax(84px,.22fr) minmax(72px,.18fr) minmax(54px,.12fr);gap:10px}.person-top{min-width:0;min-height:0;display:grid;grid-template-columns:minmax(0,.72fr) minmax(0,1.28fr);gap:14px;overflow:hidden}.person-profile{min-width:0;min-height:0;display:grid;grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr);gap:12px;overflow:hidden}.person-profile .scan-grid{min-width:0;min-height:0;height:100%}.person-profile .face-scan{min-width:0;min-height:0;display:flex;flex-direction:column;overflow:hidden}.person-profile .identity-card{min-width:0;min-height:0;overflow:hidden}.person-middle{min-width:0;min-height:0;display:grid;grid-template-columns:minmax(0,.5fr) minmax(0,1.5fr);gap:14px;overflow:hidden}.dossier-layout>.operation-log{padding:9px 13px}.dossier-layout>.operation-log .log-lines{display:grid;grid-template-columns:1fr 1fr 1fr;gap:0 16px;margin-top:5px}.dossier-layout>.operation-log .log-line{padding:2px 0;font-size:7px}.dossier-layout>.final-alert{padding:9px 13px;overflow:hidden}",
      ".geo-track{min-width:0;min-height:0;display:flex;flex-direction:column;overflow:hidden}.geo-map{position:relative;width:100%;min-width:0;min-height:0;flex:1;border:1px solid color-mix(in srgb,var(--secondary) 28%,transparent);overflow:hidden;background:linear-gradient(rgba(72,197,214,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(72,197,214,.045) 1px,transparent 1px),#05090b;background-size:8% 14%}",
      ".geo-map svg{position:absolute;inset:0;width:100%;height:100%}.districts{fill:rgba(72,197,214,.025);stroke:rgba(72,197,214,.16);stroke-width:1}.roads{fill:none;stroke:rgba(220,230,234,.13);stroke-width:5}.roads path:nth-child(even){stroke-width:2}.track-path{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:9 7;filter:drop-shadow(0 0 4px var(--primary));animation:pathFlow 2.8s linear infinite}@keyframes pathFlow{to{stroke-dashoffset:-32}}",
      ".map-marker{position:absolute;z-index:3;font-size:7px;letter-spacing:.08em}.map-marker i{position:absolute;width:9px;height:9px;border-radius:50%}.map-marker span{display:block;min-width:115px;padding:4px 6px;background:rgba(0,0,0,.72);border-left:1px solid;color:#66737a}.map-marker b{display:block;margin-top:2px;color:#c8d0d3;font-weight:400}.last-marker{left:25%;top:63%}.last-marker i{left:-4px;top:-4px;border:2px solid var(--primary);background:#07090a}.last-marker span{transform:translate(8px,8px);border-color:var(--primary)}.current-marker{left:70%;top:35%}.current-marker i{left:-4px;top:-4px;background:var(--secondary);box-shadow:0 0 0 0 rgba(72,197,214,.45);animation:beacon 2s infinite}.current-marker span{transform:translate(-120px,8px);border-color:var(--secondary)}@keyframes beacon{70%{box-shadow:0 0 0 18px rgba(72,197,214,0)}}",
      ".map-scan{position:absolute;left:70%;top:35%;width:120px;height:120px;transform:translate(-50%,-50%);border:1px solid rgba(72,197,214,.12);border-radius:50%;animation:radar 4s ease-out infinite}@keyframes radar{from{transform:translate(-50%,-50%) scale(.2);opacity:.7}to{transform:translate(-50%,-50%) scale(1.35);opacity:0}}",
      ".geo-overlay{position:absolute;left:8px;right:8px;bottom:7px;display:flex;justify-content:space-between;color:#637078;font-size:7px}.geo-status{display:flex;justify-content:space-between;gap:10px;padding:6px 8px;border:1px solid rgba(255,255,255,.07);border-top:0;color:#637078;font-size:7px;letter-spacing:.08em}.geo-status strong{color:var(--primary)}.geo-status b{color:var(--secondary);font-weight:400;text-align:right}",
      ".movement-timeline{min-height:0;padding:10px 14px;border:1px solid rgba(255,255,255,.07);overflow:hidden}.timeline-list{display:grid;grid-template-columns:repeat(5,1fr);margin-top:10px}.timeline-entry{position:relative;padding:14px 9px 0;border-top:1px solid rgba(72,197,214,.2);opacity:.42}.timeline-entry i{position:absolute;left:8px;top:-4px;width:7px;height:7px;border-radius:50%;background:var(--secondary);box-shadow:0 0 8px rgba(72,197,214,.5)}.timeline-entry time{display:block;color:var(--primary);font-size:8px}.timeline-entry span{display:block;margin-top:3px;color:#7a868c;font-size:7px;line-height:1.35}.auto-play .timeline-entry{animation:timelineReveal .4s both;animation-delay:calc(var(--delay) * .65s + 1s)}@keyframes timelineReveal{to{opacity:1}}",
      ".transfer-layout{display:grid;grid-template-columns:minmax(0,.76fr) minmax(0,1.38fr) minmax(220px,.46fr);grid-template-rows:minmax(0,1fr) minmax(106px,.28fr);gap:12px}.transfer-left,.transfer-center,.transfer-right,.transfer-bottom{min-width:0;min-height:0;overflow:hidden}.transfer-left{display:grid;grid-template-rows:minmax(0,.58fr) minmax(0,.42fr);gap:12px}.transfer-center{display:grid;grid-template-rows:minmax(0,.58fr) minmax(0,.42fr);gap:12px}.transfer-right{display:grid}.transfer-bottom{grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1.62fr) minmax(260px,.38fr);gap:12px}",
      ".packet-transfer{min-height:0;padding:16px 18px;border:1px solid color-mix(in srgb,var(--primary) 34%,transparent);background:linear-gradient(90deg,color-mix(in srgb,var(--primary) 7%,transparent),transparent);overflow:hidden}.transfer-head{display:flex;justify-content:space-between;align-items:flex-start;color:#79858b;font-size:9px;letter-spacing:.12em}.transfer-head strong{color:var(--primary);font-size:36px;font-weight:400;line-height:1}.transfer-metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:10px 0 9px}.transfer-metrics span{padding:6px 7px;border:1px solid rgba(255,255,255,.06);color:#58656b;font-size:7px}.transfer-metrics b{display:block;margin-top:2px;color:#c8d0d3;font-weight:400}.copy-status{display:flex;justify-content:space-between;margin-bottom:9px;color:#607079;font-size:7px;letter-spacing:.12em}.copy-status b{color:var(--primary);font-weight:400}.copy-status[data-transfer-state='completed'] b{color:#65d69c}.copy-status[data-transfer-state='failed'] b{color:var(--danger)}.packet-lanes{display:grid;gap:7px}.packet-lane{position:relative;display:grid;grid-template-columns:45px repeat(20,1fr);gap:3px;align-items:center}.packet-lane span{color:#5f6b71;font-size:7px}.packet-lane.active-write span{color:var(--primary)}.packet-lane i{height:21px;border:1px solid #20292d;background:#090c0e;transition:background .45s,border-color .45s,box-shadow .45s,opacity .45s}.packet-lane i.filled{border-color:color-mix(in srgb,var(--primary) 48%,transparent);background:color-mix(in srgb,var(--primary) 34%,#07100e);box-shadow:inset 0 -8px 14px rgba(0,0,0,.32);animation:blockPulse 2.8s calc(var(--i)*.04s) infinite}.transfer-completed .packet-lane i.filled{border-color:rgba(101,214,156,.7);background:rgba(101,214,156,.2)}.transfer-failed .packet-lane i.filled:nth-of-type(5n){border-color:rgba(255,118,94,.7);background:rgba(255,118,94,.18)}.packet-lane i.pending{opacity:.42;border-color:rgba(143,169,255,.24);background:rgba(143,169,255,.04)}.packet-lane i.pending.ghost-filled{opacity:.75;border-color:color-mix(in srgb,var(--primary) 38%,transparent);background:color-mix(in srgb,var(--primary) 18%,#07100e)}.packet-lane i.pending.writing-now{opacity:1;border-color:var(--secondary);background:color-mix(in srgb,var(--secondary) 44%,#07100e);box-shadow:0 0 12px color-mix(in srgb,var(--secondary) 36%,transparent)}.packet-lane b{position:absolute;top:3px;bottom:3px;width:18px;background:linear-gradient(90deg,transparent,var(--secondary),transparent);opacity:.24;animation:packetSweep 4.2s linear infinite}.transfer-completed .packet-lane b,.transfer-failed .packet-lane b{display:none}.packet-lane.active-write b{opacity:.55;animation-duration:2.6s}@keyframes blockPulse{50%{filter:brightness(1.35)}}@keyframes packetSweep{from{left:48px}to{left:100%}}.checksum{margin-top:10px;color:#59666c;font-size:8px;letter-spacing:.12em}.checksum span{float:right;color:var(--secondary)}",
      ".payload-manifest,.integrity-matrix,.relay-route,.risk-monitor{border:1px solid rgba(255,255,255,.08);background:rgba(0,0,0,.18);overflow:hidden}.payload-manifest{padding:13px 14px}.manifest-list{margin-top:9px;display:grid;gap:4px}.manifest-row{display:grid;grid-template-columns:minmax(0,1fr) 54px 76px;gap:8px;align-items:center;padding:5px 0;border-top:1px solid rgba(255,255,255,.045);font-size:7px;opacity:.55}.manifest-row span{color:#c1c9cc;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.manifest-row b{color:#6d7980;font-weight:400}.manifest-row em{color:var(--primary);font-style:normal;text-align:right}.auto-play .manifest-row{animation:logReveal .45s both;animation-delay:calc(var(--delay)*.4s)}",
      ".integrity-matrix{padding:12px 14px}.integrity-summary{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0}.integrity-summary span{padding:6px;border:1px solid rgba(255,255,255,.055);color:#59666c;font-size:7px}.integrity-summary b{display:block;color:#d0d7da;font-weight:400}.matrix-grid{display:grid;grid-template-columns:repeat(16,1fr);gap:3px}.matrix-grid i{height:8px;background:rgba(83,211,179,.22);box-shadow:0 0 8px rgba(83,211,179,.05);animation:matrixBlink 3.4s calc(var(--delay)*.03s) infinite}.matrix-grid i.warn{background:rgba(255,197,94,.35)}.matrix-grid i.retry{background:rgba(255,118,94,.35)}@keyframes matrixBlink{50%{opacity:.35}}.checksum-list{margin-top:8px}.checksum-row{display:grid;grid-template-columns:52px 48px 1fr;gap:6px;padding:3px 0;border-top:1px solid rgba(255,255,255,.045);font-size:7px}.checksum-row span{color:#647078}.checksum-row b{color:var(--primary);font-weight:400}.checksum-row em{color:#88949a;font-style:normal;text-align:right}",
      ".relay-route{position:relative;padding:12px 14px}.route-canvas{position:relative;height:100%;min-height:0}.route-canvas svg{position:absolute;inset:0;width:100%;height:100%}.route-link{fill:none;stroke:rgba(143,169,255,.18);stroke-width:2}.route-pulse{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:20 520;filter:drop-shadow(0 0 5px var(--primary));animation:routePulse 3.6s linear infinite}@keyframes routePulse{to{stroke-dashoffset:-540}}.route-node{position:absolute;transform:translate(-50%,-50%);min-width:82px;padding:6px 7px;background:rgba(0,0,0,.74);border:1px solid rgba(143,169,255,.16);font-size:7px;letter-spacing:.08em}.route-node i{position:absolute;left:50%;top:-13px;width:8px;height:8px;transform:translateX(-50%);border-radius:50%;background:var(--secondary);box-shadow:0 0 12px rgba(143,169,255,.6)}.route-node span{display:block;color:#66727a}.route-node b{display:block;margin-top:2px;color:#d0d7da;font-weight:400}.source{left:8%;top:52%}.relay-a{left:28%;top:30%}.relay-b{left:50%;top:54%}.relay-c{left:72%;top:28%}.destination{left:92%;top:54%}.route-meta{position:absolute;left:14px;right:14px;bottom:8px;display:flex;justify-content:space-between;color:#657178;font-size:7px}.route-meta b{color:var(--secondary);font-weight:400}",
      ".risk-monitor{padding:14px;display:grid;align-content:start;gap:12px}.risk-meter span{display:flex;justify-content:space-between;color:#6a767c;font-size:8px;letter-spacing:.1em}.risk-meter b{color:#d0d7da;font-weight:400}.risk-meter i{display:block;height:5px;margin-top:5px;background:#12191c;overflow:hidden}.risk-meter em{display:block;height:100%;background:linear-gradient(90deg,var(--primary),var(--danger));box-shadow:0 0 12px rgba(255,118,94,.18);animation:riskBreathe 3s infinite}@keyframes riskBreathe{50%{filter:brightness(1.35)}}.risk-state,.risk-window{padding:10px;border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.018)}.risk-state span,.risk-window span{display:block;color:#657178;font-size:7px;letter-spacing:.12em}.risk-state b{display:block;margin-top:4px;color:var(--primary);font-weight:400;font-size:10px}.risk-window strong{display:block;margin-top:4px;color:var(--danger);font-weight:400;font-size:24px;letter-spacing:.08em}",
      ".transfer-layout .operation-log{padding:11px 14px;border:1px solid rgba(255,255,255,.07);border-left:1px solid color-mix(in srgb,var(--secondary) 30%,transparent)}.transfer-layout .operation-log .log-lines{display:grid;grid-template-columns:1fr 1fr;gap:0 18px;margin-top:7px}.transfer-layout .operation-log .log-line{padding:3px 0;font-size:7px}.transfer-bottom .final-alert{padding:12px 14px;align-self:stretch}",
      ".orbital-layout{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(280px,.55fr)}.orbital-visual{position:relative;min-height:0;border-right:1px solid rgba(255,255,255,.07);padding-right:22px}.orbital-telemetry{display:grid;grid-template-rows:auto 1fr auto;gap:16px}",
      ".world-map{position:absolute;inset:0 22px 180px 0;overflow:hidden;border:1px solid rgba(101,184,232,.13);background:linear-gradient(rgba(101,184,232,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(101,184,232,.05) 1px,transparent 1px);background-size:8.33% 16.66%}",
      ".map-land{position:absolute;display:block;border:1px solid rgba(101,184,232,.2);background:rgba(101,184,232,.035);filter:blur(.2px)}.land-a{left:10%;top:24%;width:28%;height:31%;clip-path:polygon(0 20%,35% 0,72% 18%,100% 8%,89% 62%,56% 100%,23% 78%)}.land-b{left:43%;top:15%;width:21%;height:46%;clip-path:polygon(19% 0,100% 14%,78% 50%,90% 100%,31% 78%,0 36%)}.land-c{right:6%;top:34%;width:24%;height:26%;clip-path:polygon(0 25%,48% 0,100% 42%,79% 100%,22% 81%)}",
      ".orbit-line{position:absolute;left:4%;top:47%;width:90%;height:28%;border-top:1px solid var(--secondary);border-radius:50%;transform:rotate(-8deg);opacity:.5}.signal-point{position:absolute;left:68%;top:35%;width:6px;height:6px;border-radius:50%;background:var(--primary);box-shadow:0 0 0 8px rgba(101,184,232,.08),0 0 22px var(--primary);animation:pulse 2.4s infinite}",
      "@keyframes pulse{50%{box-shadow:0 0 0 16px rgba(101,184,232,0),0 0 28px var(--primary)}}",
      ".globe{position:absolute;right:7%;top:10%;width:170px;height:170px;border:1px solid rgba(101,184,232,.35);border-radius:50%;box-shadow:inset -24px -8px 40px rgba(0,0,0,.7),0 0 40px rgba(101,184,232,.05);overflow:hidden}.globe:before,.globe:after{content:'';position:absolute;inset:12% 35%;border:1px solid rgba(101,184,232,.18);border-radius:50%}.globe:after{inset:35% 5%;}.globe i{position:absolute;inset:-50%;background:linear-gradient(90deg,transparent 46%,rgba(101,184,232,.16) 50%,transparent 54%);animation:globeScan 7s linear infinite}.globe span{position:absolute;left:20%;top:32%;width:48%;height:30%;border:1px solid rgba(230,196,107,.22);clip-path:polygon(0 26%,35% 0,100% 23%,70% 100%,20% 75%)}",
      "@keyframes globeScan{to{transform:rotate(360deg)}}",
      ".signal-wave{position:absolute;left:0;right:22px;bottom:0;height:165px;padding-top:10px;border-top:1px solid rgba(255,255,255,.08)}.signal-wave svg{width:100%;height:105px}.wave-grid{fill:none;stroke:rgba(101,184,232,.08);stroke-width:1}.wave-line{fill:none;stroke:var(--primary);stroke-width:1.4;filter:drop-shadow(0 0 4px var(--primary));stroke-dasharray:900;animation:waveDraw 5s linear infinite}@keyframes waveDraw{from{stroke-dashoffset:900}to{stroke-dashoffset:0}}",
      ".wave-meta{display:flex;justify-content:space-between;color:#69767d;font-size:9px}.wave-meta strong{color:var(--secondary);font-weight:400}",
      "@media(max-width:800px){.scene-header{height:64px;padding:10px 16px}.scene-layout{height:calc(100% - 90px);padding:12px 14px;gap:8px}.scene-footer{height:26px;padding:0 16px}.transfer-layout,.orbital-layout{grid-template-columns:1fr 1fr}.person-top{grid-template-columns:minmax(220px,.75fr) 1.25fr}.person-profile{grid-template-columns:1fr}.person-profile .identity-card{display:none}.person-middle{grid-template-columns:.65fr 1.35fr}.identity-card h2{font-size:21px}.packet-lane{gap:2px}.packet-lane i{height:32px}.globe{width:120px;height:120px}}"
    ].join("");
  }

  function buildDocument(state) {
    var scene = state.scene;
    var e = utils.escapeHtml;
    var title = e((state.systemData && state.systemData.name || scene.label) + " // PROPTERM");
    var styleVars = "--primary:" + scene.accents.primary + ";--secondary:" + scene.accents.secondary + ";--danger:" + scene.accents.danger;

    return "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\">" +
      "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">" +
      "<title>" + title + "</title><style>" + sceneCss() + "</style></head>" +
      "<body class=\"scene-" + e(scene.id) + "\" style=\"" + styleVars + "\">" +
      '<header class="scene-header"><div class="system-id"><span>' +
      e(state.systemData && state.systemData.agency || "PROPTERM / FICTIONAL OPERATIONS DISPLAY") + '</span><strong>' +
      e(state.systemData && state.systemData.name || scene.label.toUpperCase()) + '</strong></div><div class="header-meta"><span>' +
      e(scene.label.toUpperCase()) + ' / LOCAL SCENE CLOCK</span><strong id="scene-clock">00:00:00 UTC</strong></div></header>' +
      layoutMarkup(state) +
      '<footer class="scene-footer"><span>SIMULATION STATUS <b>STABLE</b></span><span>OFFLINE PROP DISPLAY / NO LIVE SYSTEM CONNECTION</span></footer>' +
      "<script>" + runtimeScript(state.playbackMode) + "<\/script></body></html>";
  }

  Propterm.canvasEngine = { buildDocument: buildDocument };
  // TODO: Add selectable layout templates without moving layout decisions into widget renderers.
}());
