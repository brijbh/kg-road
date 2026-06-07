(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "identity-card",
    label: "Identity Card",
    summary: "Fictional subject dossier",
    fields: [
      { key: "name", label: "SUBJECT NAME", type: "text" },
      { key: "classification", label: "CLASSIFICATION", type: "text" },
      { key: "detail", label: "DETAIL LINE", type: "text" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      return '<section class="widget identity-card">' +
        '<div class="widget-kicker">SUBJECT RECORD / FICTIONAL</div>' +
        '<div class="identity-code">' + e(data.classification) + '</div>' +
        '<h2>' + e(data.name) + '</h2>' +
        '<p>' + e(data.detail) + '</p>' +
        '<div class="identity-bars"><i></i><i></i><i></i><i></i><i></i></div>' +
      '</section>';
    }
  });
}());
