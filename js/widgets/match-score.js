(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "match-score",
    label: "Match Score",
    summary: "Confidence indicator",
    fields: [
      { key: "label", label: "MATCH LABEL", type: "text" },
      { key: "score", label: "MATCH PERCENTAGE", type: "text" },
      { key: "status", label: "MATCH STATUS", type: "text" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      var numeric = Math.max(0, Math.min(100, parseFloat(data.score) || 0));
      return '<section class="widget match-score">' +
        '<div><span>' + e(data.label) + '</span><strong class="score-value" data-score="' + numeric + '">0%</strong></div>' +
        '<div class="score-track"><i style="width:' + numeric + '%"></i></div>' +
        '<p>' + e(data.status) + '</p>' +
      '</section>';
    }
  });
}());
