(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "relay-route",
    label: "Relay Route",
    summary: "Fictional node topology",
    fields: [
      { key: "source", label: "SOURCE NODE", type: "text" },
      { key: "relayA", label: "RELAY A", type: "text" },
      { key: "relayB", label: "RELAY B", type: "text" },
      { key: "relayC", label: "RELAY C", type: "text" },
      { key: "destination", label: "DESTINATION NODE", type: "text" },
      { key: "latency", label: "LATENCY", type: "text" },
      { key: "packetLoss", label: "PACKET LOSS", type: "text" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      var nodes = [
        ["source", data.source, "SOURCE"],
        ["relay-a", data.relayA, "RELAY"],
        ["relay-b", data.relayB, "RELAY"],
        ["relay-c", data.relayC, "RELAY"],
        ["destination", data.destination, "DEST"]
      ].map(function (node) {
        return '<div class="route-node ' + node[0] + '"><i></i><span>' + e(node[2]) + '</span><b>' + e(node[1]) + '</b></div>';
      }).join("");
      return '<section class="widget relay-route"><div class="route-canvas"><svg viewBox="0 0 760 220" preserveAspectRatio="none" aria-hidden="true">' +
        '<path class="route-link" d="M62 115 C170 38 262 178 374 112 S590 34 700 118"/>' +
        '<path class="route-pulse" d="M62 115 C170 38 262 178 374 112 S590 34 700 118"/>' +
        '</svg>' + nodes + '</div><div class="route-meta"><span>LATENCY <b>' + e(data.latency) +
        '</b></span><span>PACKET LOSS <b>' + e(data.packetLoss) + '</b></span></div></section>';
    }
  });
}());
