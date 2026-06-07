(function () {
  "use strict";
  window.Propterm = window.Propterm || {};

  function download(state) {
    var html = Propterm.canvasEngine.buildDocument(state);
    var blob = new Blob([html], { type: "text/html;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = "propterm-" + Propterm.utils.slugify(state.scene.id) + ".html";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  Propterm.exportEngine = { download: download };

  // TODO: Add transparent-background, OBS overlay, preset bundle, and aspect-ratio export modes.
}());
