(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "frequency-panel",
    label: "Frequency Panel",
    summary: "Band, carrier, modulation, and protocol",
    fields: [
      { key: "band", label: "BAND", type: "text" },
      { key: "frequency", label: "FREQUENCY", type: "text" },
      { key: "modulation", label: "MODULATION", type: "text" },
      { key: "protocol", label: "PROTOCOL LABEL", type: "text" },
      { key: "crypto", label: "FICTIONAL ENCRYPTION LABEL", type: "text" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      return '<section class="widget frequency-panel"><div class="widget-kicker">FREQUENCY / CARRIER</div>' +
        '<div class="frequency-main">' + e(data.frequency) + '</div>' +
        '<div class="frequency-grid"><span>BAND <b>' + e(data.band) + '</b></span><span>MOD <b>' + e(data.modulation) + '</b></span><span>PROTO <b>' + e(data.protocol) + '</b></span><span>LABEL <b>' + e(data.crypto) + '</b></span></div>' +
      '</section>';
    }
  });
}());
