(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "identity-card",
    label: "Identity Card",
    summary: "Fictional subject dossier",
    fields: [
      { key: "name", label: "SUBJECT NAME", type: "text" },
      { key: "alias", label: "ALIAS", type: "text" },
      { key: "age", label: "AGE", type: "text" },
      { key: "nationality", label: "NATIONALITY", type: "text" },
      { key: "status", label: "STATUS", type: "text" },
      { key: "clearance", label: "CLEARANCE / PRIORITY", type: "text" },
      { key: "lastSeen", label: "LAST SEEN", type: "text" },
      { key: "caseId", label: "CASE ID", type: "text" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      return '<section class="widget identity-card">' +
        '<div class="widget-kicker">SUBJECT RECORD / FICTIONAL</div>' +
        '<div class="identity-code">CASE / ' + e(data.caseId) + '</div>' +
        '<h2>' + e(data.name) + '</h2>' +
        '<p class="identity-alias">ALIAS: ' + e(data.alias) + '</p>' +
        '<div class="identity-grid">' +
          '<span>AGE<strong>' + e(data.age) + '</strong></span>' +
          '<span>NATIONALITY<strong>' + e(data.nationality) + '</strong></span>' +
          '<span>STATUS<strong>' + e(data.status) + '</strong></span>' +
          '<span>CLEARANCE<strong>' + e(data.clearance) + '</strong></span>' +
          '<span class="wide">LAST SEEN<strong>' + e(data.lastSeen) + '</strong></span>' +
        '</div>' +
      '</section>';
    }
  });
}());
