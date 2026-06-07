(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "final-alert",
    label: "Final Alert",
    summary: "Scene outcome message",
    fields: [
      { key: "message", label: "ALERT TITLE", type: "text" },
      { key: "detail", label: "ALERT SUBTITLE", type: "text" },
      {
        key: "type",
        label: "ALERT TYPE",
        type: "select",
        options: ["success", "warning", "danger", "neutral"]
      }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      var type = ["success", "warning", "danger", "neutral"].includes(data.type) ? data.type : "neutral";
      return '<section class="widget final-alert alert-' + type + '"><i></i><div><span>SEQUENCE RESULT / ' + e(type.toUpperCase()) + '</span><strong>' +
        e(data.message) + '</strong><p>' + e(data.detail) + '</p></div></section>';
    }
  });
}());
