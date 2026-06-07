(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "packet-transfer",
    label: "Packet Transfer",
    summary: "Transfer lanes and blocks",
    fields: [
      { key: "payload", label: "PAYLOAD", type: "text" },
      { key: "progress", label: "PROGRESS", type: "text" },
      { key: "checksum", label: "CHECKSUM", type: "text" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      var numeric = Math.max(0, Math.min(100, parseFloat(data.progress) || 0));
      var blocks = Array.from({ length: 18 }, function (_, index) {
        return '<i class="' + (index < Math.round(numeric / 5.56) ? "filled" : "") + '"></i>';
      }).join("");
      return '<section class="widget packet-transfer">' +
        '<div class="transfer-head"><span>PAYLOAD / ' + e(data.payload) + '</span><strong>' + e(data.progress) + '%</strong></div>' +
        '<div class="packet-lane">' + blocks + '</div>' +
        '<div class="checksum">INTEGRITY HASH <span>' + e(data.checksum) + '</span></div>' +
      '</section>';
    }
  });
}());
