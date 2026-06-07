(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "face-scan",
    label: "Face Scan",
    summary: "Abstract biometric grid",
    fields: [
      { key: "scanLabel", label: "SCAN LABEL", type: "text" },
      { key: "matchText", label: "MATCH TEXT", type: "text" },
      { key: "reference", label: "REFERENCE ID", type: "text" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      var image = data.imageDataUrl
        ? '<img class="subject-image" src="' + e(data.imageDataUrl) + '" alt="Uploaded fictional subject">'
        : '<div class="scan-silhouette"></div>';
      return '<section class="widget face-scan">' +
        '<div class="scan-grid">' + image + '<div class="biometric-overlay"></div><div class="scan-line"></div>' +
        '<span class="scan-corner c1"></span><span class="scan-corner c2"></span>' +
        '<span class="scan-corner c3"></span><span class="scan-corner c4"></span></div>' +
        '<div class="scan-status"><span>' + e(data.scanLabel) + '</span><b>' + e(data.matchText) + '</b></div>' +
        '<div class="scan-meta"><span>LOCAL IMAGE / NO UPLOAD</span><strong>' + e(data.reference) + '</strong></div>' +
      '</section>';
    }
  });
}());
