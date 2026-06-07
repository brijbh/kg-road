(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "uplink-control",
    label: "Uplink Control",
    summary: "Mode, action, and operator command",
    fields: [
      {
        key: "mode",
        label: "COMMS MODE",
        type: "select",
        options: ["acquiring", "locked", "transmitting", "degraded", "failed", "custom"]
      },
      { key: "action", label: "PRIMARY ACTION", type: "text" },
      { key: "command", label: "OPERATOR COMMAND", type: "text" },
      { key: "target", label: "TARGET SATELLITE", type: "text" },
      { key: "groundStation", label: "GROUND STATION", type: "text" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      var mode = ["acquiring", "locked", "transmitting", "degraded", "failed", "custom"].includes(data.mode) ? data.mode : "custom";
      return '<section class="widget uplink-control" data-comms-mode="' + mode + '">' +
        '<div class="widget-kicker">UPLINK CONTROL / ' + e(mode.toUpperCase()) + '</div>' +
        '<div class="uplink-action">' + e(data.action) + '</div>' +
        '<div class="uplink-command">' + e(data.command) + '</div>' +
        '<div class="uplink-meta"><span>TARGET <b>' + e(data.target) + '</b></span><span>GROUND <b>' + e(data.groundStation) + '</b></span></div>' +
      '</section>';
    }
  });
}());
