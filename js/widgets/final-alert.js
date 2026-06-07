(function () {
  "use strict";
  window.ProptermWidgetDefinitions = window.ProptermWidgetDefinitions || [];
  window.ProptermWidgetDefinitions.push({
    id: "final-alert",
    label: "Final Alert",
    summary: "Scene outcome message",
    fields: [
      { key: "message", label: "OUTCOME MESSAGE", type: "text" },
      { key: "detail", label: "OUTCOME DETAIL", type: "text" }
    ],
    render: function (data, helpers) {
      var e = helpers.escapeHtml;
      return '<section class="widget final-alert"><i></i><div><span>SEQUENCE RESULT</span><strong>' +
        e(data.message) + '</strong><p>' + e(data.detail) + '</p></div></section>';
    }
  });
}());
