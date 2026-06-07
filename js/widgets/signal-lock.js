(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "signal-lock",
    label: "Signal Lock",
    summary: "Carrier strength and lock quality",
    fields: [
      { key: "confidence", label: "LOCK CONFIDENCE", type: "text" },
      { key: "snr", label: "SNR", type: "text" },
      { key: "packetLoss", label: "PACKET LOSS", type: "text" },
      { key: "carrier", label: "CARRIER STATE", type: "text" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      var numeric = Math.max(0, Math.min(100, parseFloat(data.confidence) || 0));
      return '<section class="widget signal-lock"><div class="widget-kicker">SIGNAL LOCK</div>' +
        '<div class="lock-ring" style="--lock:' + numeric + '"><span>' + e(data.confidence) + '%</span></div>' +
        '<div class="lock-readouts"><span>SNR <b>' + e(data.snr) + '</b></span><span>LOSS <b>' + e(data.packetLoss) + '</b></span><span>CARRIER <b>' + e(data.carrier) + '</b></span></div>' +
      '</section>';
    }
  });
}());
