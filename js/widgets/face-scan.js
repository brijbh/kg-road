(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "face-scan",
    label: "Face Scan",
    summary: "Abstract biometric grid",
    fields: [
      { key: "scanLabel", label: "SCAN LABEL", type: "text" },
      { key: "reference", label: "REFERENCE ID", type: "text" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      return '<section class="widget face-scan">' +
        '<div class="scan-grid"><div class="scan-silhouette"></div><div class="scan-line"></div>' +
        '<span class="scan-corner c1"></span><span class="scan-corner c2"></span>' +
        '<span class="scan-corner c3"></span><span class="scan-corner c4"></span></div>' +
        '<div class="scan-meta"><span>' + e(data.scanLabel) + '</span><strong>' + e(data.reference) + '</strong></div>' +
      '</section>';
    }
  });
}());
