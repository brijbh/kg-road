(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "integrity-matrix",
    label: "Integrity Matrix",
    summary: "Checksum and block verification",
    fields: [
      { key: "verified", label: "VERIFIED BLOCKS", type: "text" },
      { key: "retries", label: "RETRY COUNT", type: "text" },
      { key: "corruption", label: "CORRUPTION COUNT", type: "text" },
      { key: "rows", label: "CHECKSUM ROWS", type: "textarea" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      var cells = Array.from({ length: 64 }, function (_, index) {
        var state = index % 17 === 0 ? "retry" : index % 11 === 0 ? "warn" : "ok";
        return '<i class="' + state + '" style="--delay:' + index + '"></i>';
      }).join("");
      var rows = helpers.lines(data.rows).map(function (line) {
        var parts = line.split("|").map(function (part) { return part.trim(); });
        return '<div class="checksum-row"><span>' + e(parts[0] || "SEG") + '</span><b>' +
          e(parts[1] || "PENDING") + '</b><em>' + e(parts[2] || "--") + '</em></div>';
      }).join("");
      return '<section class="widget integrity-matrix"><div class="widget-kicker">INTEGRITY MATRIX</div>' +
        '<div class="integrity-summary"><span>VERIFIED <b>' + e(data.verified) + '</b></span><span>RETRIES <b>' +
        e(data.retries) + '</b></span><span>DRIFT <b>' + e(data.corruption) + '</b></span></div>' +
        '<div class="matrix-grid">' + cells + '</div><div class="checksum-list">' + rows + '</div></section>';
    }
  });
}());
