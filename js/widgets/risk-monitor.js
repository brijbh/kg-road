(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "risk-monitor",
    label: "Risk Monitor",
    summary: "Tension and channel stability",
    fields: [
      { key: "traceRisk", label: "TRACE RISK", type: "text" },
      { key: "stability", label: "CHANNEL STABILITY", type: "text" },
      { key: "exposure", label: "TRANSFER EXPOSURE", type: "text" },
      { key: "failsafe", label: "FAILSAFE STATE", type: "text" },
      { key: "window", label: "WINDOW REMAINING", type: "text" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      function meter(label, value) {
        var numeric = Math.max(0, Math.min(100, parseFloat(value) || 0));
        return '<div class="risk-meter"><span>' + e(label) + '<b>' + e(value) + '%</b></span><i><em style="width:' + numeric + '%"></em></i></div>';
      }
      return '<section class="widget risk-monitor"><div class="widget-kicker">TRANSFER RISK STATE</div>' +
        meter("TRACE RISK", data.traceRisk) + meter("CHANNEL STABILITY", data.stability) +
        meter("EXPOSURE", data.exposure) +
        '<div class="risk-state"><span>FAILSAFE</span><b>' + e(data.failsafe) + '</b></div>' +
        '<div class="risk-window"><span>WINDOW REMAINING</span><strong>' + e(data.window) + '</strong></div></section>';
    }
  });
}());
